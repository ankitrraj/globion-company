"use client";

import { useEffect, useRef, useState } from "react";
import { gradient, hexToRgb, prefersReducedMotion } from "@/lib/palette";

const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

// Domain-warped fbm mapped through the 5-stop Ember ramp, then 8x8 Bayer ordered dither.
// Dark at the top, bright bone at the bottom: fire rising from the base.
const FS = `precision highp float;
uniform vec2 r;uniform float t,px,amt;uniform vec2 m;uniform vec3 c0,c1,c2,c3,c4;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
float b2(vec2 a){a=floor(a);return fract(dot(a,vec2(.5,a.y*.75)));}
float b4(vec2 a){return b2(.5*a)*.25+b2(a);}
float b8(vec2 a){return b4(.5*a)*.25+b2(a);}
vec3 ramp(float v){v=clamp(v,0.,1.)*4.;
 if(v<1.)return mix(c0,c1,v);if(v<2.)return mix(c1,c2,v-1.);if(v<3.)return mix(c2,c3,v-2.);return mix(c3,c4,v-3.);}
void main(){
 vec2 cell=floor(gl_FragCoord.xy/px);vec2 uv=cell*px/r;
 vec2 p=uv*vec2(r.x/r.y,1.)*1.4;
 vec2 q=vec2(fbm(p+vec2(0.,t*.05)),fbm(p+vec2(5.2,1.3)-t*.04));
 float f=fbm(p+1.8*q+m*.25+t*.02);
 float v=1.02-uv.y*1.5+uv.x*.14+(f-.5)*.8;
 v=smoothstep(0.,1.,v);
 float d=floor(v*7.+b8(cell))/7.;
 v=mix(v,d,amt);
 gl_FragColor=vec4(ramp(v),1.);}`;

type Props = { pixelSize?: number; grain?: number; className?: string };

/**
 * Live WebGL heat gradient with dither. Starts only when within 400px of the
 * viewport, pauses off-screen and in hidden tabs, renders one still frame under
 * reduced motion or save-data. Until the first frame, the parent's CSS gradient shows.
 */
export function HeatGradient({ pixelSize = 3, grain = 0.7, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let cleanup = () => {};

    const boot = () => {
      const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
      if (!gl) return;
      const sh = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(prog, "a");
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      const U = Object.fromEntries(
        ["r", "t", "px", "amt", "m", "c0", "c1", "c2", "c3", "c4"].map((k) => [k, gl.getUniformLocation(prog, k)]),
      );
      gradient.forEach((c, i) => gl.uniform3fv(U["c" + i], hexToRgb(c)));
      gl.uniform1f(U.amt, grain);

      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      const still = prefersReducedMotion() || !!conn?.saveData;
      const mouse = [0, 0], target = [0, 0];
      let visible = true, raf = 0;
      const t0 = performance.now();

      const size = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        cv.width = Math.round(cv.clientWidth * dpr);
        cv.height = Math.round(cv.clientHeight * dpr);
        gl.viewport(0, 0, cv.width, cv.height);
        gl.uniform2f(U.r, cv.width, cv.height);
        gl.uniform1f(U.px, Math.max(1, pixelSize * dpr));
      };
      const draw = (time: number) => {
        mouse[0] += (target[0] - mouse[0]) * 0.04;
        mouse[1] += (target[1] - mouse[1]) * 0.04;
        gl.uniform1f(U.t, time);
        gl.uniform2f(U.m, mouse[0], mouse[1]);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      const loop = (now: number) => {
        raf = 0;
        if (!visible || document.hidden) return;
        draw((now - t0) / 1000);
        raf = requestAnimationFrame(loop);
      };
      const start = () => {
        if (!still && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
      };

      size();
      draw(12);
      setReady(true);
      start();

      const ro = new ResizeObserver(() => {
        size();
        draw(still ? 12 : (performance.now() - t0) / 1000);
      });
      ro.observe(cv);
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        start();
      });
      io.observe(cv);
      const host = cv.parentElement?.parentElement ?? cv;
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = host.getBoundingClientRect();
        target[0] = (e.clientX - r.left) / r.width - 0.5;
        target[1] = 0.5 - (e.clientY - r.top) / r.height;
      };
      host.addEventListener("pointermove", onMove);
      document.addEventListener("visibilitychange", start);

      cleanup = () => {
        ro.disconnect();
        io.disconnect();
        host.removeEventListener("pointermove", onMove);
        document.removeEventListener("visibilitychange", start);
        if (raf) cancelAnimationFrame(raf);
      };
    };

    // Lazy: compile the shader only when the footer is near.
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          near.disconnect();
          boot();
        }
      },
      { rootMargin: "400px" },
    );
    near.observe(cv);

    return () => {
      near.disconnect();
      cleanup();
    };
  }, [pixelSize, grain]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{ opacity: ready ? 1 : 0, transition: "opacity .4s" }}
    />
  );
}
