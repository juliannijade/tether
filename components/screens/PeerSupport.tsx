import { peerSteps } from "@/lib/data";

// Feature 4: Supervised Peer Support (planned service, shown as a flow only)
export default function PeerSupport() {
  return (
    <div className="page">
      <p className="eyebrow">FEATURE 4</p>
      <h2 className="title">Supervised Peer Support</h2>
      <span className="badge-planned">Planned</span>
      <p className="body">
        A fellow student, trained to listen. This needs a proper support service behind it, so it is not available yet.
      </p>

      <section className="panel">
        <h2 className="h2">How it will work</h2>
        <ol className="timeline">
          {peerSteps.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong>
              <span className="small">{s.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="callout warm">
        <strong>Peer listeners will</strong>
        <ul className="bullets">
          <li>Be selected, trained and supervised</li>
          <li>Listen, follow up and refer you to a professional when needed</li>
        </ul>
        <strong>Peer listeners will not</strong>
        <ul className="bullets">
          <li>Diagnose or provide therapy</li>
          <li>Promise absolute confidentiality</li>
        </ul>
      </section>

      <button className="btn-primary" disabled>Request support (planned)</button>
    </div>
  );
}
