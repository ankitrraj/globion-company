import { BookCall } from "@/components/ui/BookCall";
import { services } from "@/content/site";

/** "What we build for companies": the full service list (products, architecture, APIs, DevOps…) and a Talk to Us call. */
export function Services() {
  return (
    <section className="svcs" aria-labelledby="svcs-h">
      <h2 id="svcs-h">What we build for companies</h2>
      <p className="soft">Not only landing pages. We design, build and run complete products, end to end.</p>
      <ul>
        {services.map((sv) => (
          <li key={sv.name}>
            <h3>{sv.name}</h3>
            <p>{sv.text}</p>
          </li>
        ))}
      </ul>
      <div className="lpbtns">
        <BookCall className="lpb dark" plan="Custom Product">
          Talk to Us
          <span className="lpb-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg>
          </span>
        </BookCall>
      </div>
    </section>
  );
}
