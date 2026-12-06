export default function NotFound() {
  return (
    <main className="band" style={{ minHeight: "60vh", display: "grid", placeContent: "center", textAlign: "center", gap: 16 }}>
      <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>Page not found.</h1>
      <p><a href="/">Back to globion.co</a></p>
    </main>
  );
}
