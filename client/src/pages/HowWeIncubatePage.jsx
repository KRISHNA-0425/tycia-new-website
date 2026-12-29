import { useEffect } from "react";
import { Link } from "react-router-dom";
import { TYCIA_DATA } from "../data/tyciaData";

export default function HowWeIncubatePage() {
  const { incubationStages, supportMenu } = TYCIA_DATA;

  useEffect(() => {
    document.title = "How We Incubate — TYCIA Foundation";
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>How We Incubate</span>
          </div>
          <h1>
            <span className="accent">How we incubate.</span>{" "}
            <span className="muted">From a restless local spark to an independent movement.</span>
          </h1>
          <p className="lead">
            We deliver patient relational trust, catalytic seed capital, and everyday operational
            scaffolding&mdash;never cookie-cutter accelerator slide decks or short-cycle hype.
          </p>
        </div>
      </section>

      {/* 7-Stage Pathway */}
      <section className="section">
        <div className="container">
          <div className="section-header-stack">
            <h2>
              <span className="accent">Seven stages.</span>{" "}
              <span className="muted">From deep field discovery to durable transition &amp; scale.</span>
            </h2>
            <p className="lead" style={{ marginTop: "0.4rem" }}>
              Each initiative moves at the pace its terrain demands&mdash;whether inside a Delhi
              prison, a Kupwara village, or a government school.
            </p>
          </div>

          <div className="cards-grid-2">
            {incubationStages.map((s) => (
              <article key={s.num} className="prop-box" style={{ padding: "1.45rem" }}>
                <div
                  className="stage-card-head"
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "0.65rem",
                    marginBottom: "0.45rem",
                  }}
                >
                  <span
                    className="tnum"
                    style={{ fontWeight: 700, color: "var(--accent-warm)", fontSize: "0.95rem" }}
                  >
                    {s.num}
                  </span>
                  <h3 style={{ fontSize: "1.3rem" }}>{s.title}</h3>
                </div>
                <p
                  style={{
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    color: "var(--accent-primary)",
                    marginBottom: "0.6rem",
                  }}
                >
                  {s.subtitle}
                </p>
                <p style={{ fontSize: "0.92rem", color: "var(--ink-secondary)", marginBottom: "0.85rem" }}>
                  {s.what}
                </p>
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid var(--border-light)",
                    borderRadius: "var(--radius-sm)",
                    padding: "0.75rem 0.9rem",
                    fontSize: "0.84rem",
                    color: "var(--ink-primary)",
                  }}
                >
                  <strong>Field precedent:</strong> {s.examples}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9-Point Support Menu */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header-stack">
            <h2>
              <span className="accent">Nine-point support menu.</span>{" "}
              <span className="muted">What TYCIA puts behind a founder&rsquo;s lived mastery.</span>
            </h2>
            <p className="lead" style={{ marginTop: "0.4rem" }}>
              Practical legal, financial, fundraising, and strategic capabilities unlocked when
              leaders take charge.
            </p>
          </div>

          <div className="cards-grid">
            {supportMenu.map((m, idx) => (
              <div key={m.name} className="prop-box" style={{ padding: "1.35rem" }}>
                <div
                  className="tnum"
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "var(--accent-warm)",
                    marginBottom: "0.3rem",
                  }}
                >
                  0{idx + 1}
                </div>
                <h3 style={{ marginBottom: "0.45rem" }}>{m.name}</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--ink-secondary)", margin: 0 }}>
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Precision Pledge & CTA */}
      <section className="section section-dark">
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "2rem",
          }}
        >
          <div style={{ maxWidth: "62ch" }}>
            <h2>
              Grounded in <span style={{ color: "#ff7ab8" }}>real delivery,</span> not open-call hype.
            </h2>
            <p className="lead" style={{ marginTop: "0.65rem", marginBottom: 0 }}>
              TYCIA works through field immersion, co-creation, and long-term relationships. If
              you are a community leader with a grounded idea—or an institution wanting to co-invest
              in proximate leadership—let&rsquo;s start a conversation.
            </p>
          </div>
          <div className="btn-group">
            <Link className="btn btn-ember" to="/partner">
              Start a conversation
            </Link>
            <Link className="btn btn-outline" to="/portfolio">
              See portfolio proof
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
