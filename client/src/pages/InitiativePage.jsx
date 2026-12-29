import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { TYCIA_DATA } from "../data/tyciaData";
import TyciaCornerLogo from "../components/TyciaCornerLogo";

export default function InitiativePage() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id") || "project-jazba";
  const { initiatives } = TYCIA_DATA;
  const item = initiatives.find((i) => i.id === id) || initiatives[0];
  const isLegacy = item.relationship === "Legacy / concluded";
  const sameTheme = initiatives
    .filter((i) => i.theme === item.theme && i.id !== item.id)
    .slice(0, 3);

  useEffect(() => {
    document.title = `${item.name} — TYCIA Foundation Portfolio`;
  }, [item]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/portfolio">Our Portfolio</Link> /{" "}
            <span>{item.name}</span>
          </div>
          <div className="hero-grid" style={{ marginTop: "1rem" }}>
            <div>
              <div className="tag-row" style={{ marginBottom: "0.85rem" }}>
                <span className={`badge ${isLegacy ? "badge-legacy" : "badge-rel"}`}>
                  {item.relationship}
                </span>
                <span className="badge badge-stage">{item.stage}</span>
                <span className="badge badge-geo">
                  {item.geography} &middot; {item.year}
                </span>
              </div>
              <h1>{item.name}</h1>
              <p className="lead">{item.summary}</p>
              <div className="btn-group" style={{ marginTop: "1.4rem" }}>
                {item.externalUrl && (
                  <a
                    className="btn btn-primary"
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.externalLabel || "Visit official page"} &#8599;
                  </a>
                )}
                <Link className="btn btn-outline" to="/partner">
                  Collaborate on this work
                </Link>
              </div>
            </div>
            <div
              className={`collage-frame ${
                item.imageFit === "contain" ? "collage-frame--contain" : ""
              }`}
              style={{ aspectRatio: "16/10" }}
            >
              <img src={item.image} alt={item.imageAlt} />
              <TyciaCornerLogo />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container prop-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <h2>The Challenge</h2>
              <p style={{ marginTop: "0.6rem", color: "var(--ink-secondary)" }}>
                {item.challenge}
              </p>
            </div>
            <div>
              <h2>The Idea &amp; Response</h2>
              <p style={{ marginTop: "0.6rem", color: "var(--ink-secondary)" }}>{item.idea}</p>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div className="prop-box highlight" style={{ padding: "1.4rem" }}>
              <h3>TYCIA&rsquo;s Exact Role</h3>
              <p style={{ marginTop: "0.55rem", color: "var(--ink-primary)", marginBottom: 0 }}>
                {item.tyciaRole}
              </p>
            </div>
            <div className="prop-box" style={{ padding: "1.4rem" }}>
              <h3 style={{ fontSize: "1.05rem" }}>Leadership &amp; Partnerships</h3>
              <p style={{ marginTop: "0.45rem", fontSize: "0.9rem", color: "var(--ink-secondary)", marginBottom: "0.4rem" }}>
                <strong>Proximate Lead(s):</strong> {item.leaders}
              </p>
              <p style={{ fontSize: "0.9rem", color: "var(--ink-secondary)", marginBottom: 0 }}>
                <strong>Partners:</strong> {item.partnerships}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container prop-grid">
          <div className="prop-box" style={{ padding: "1.5rem" }}>
            <h2 style={{ fontSize: "1.45rem", marginBottom: "1rem" }}>Journey &amp; Evolution</h2>
            <div className="timeline">
              {item.journey.map((step, idx) => (
                <div key={idx} className="timeline-item">
                  <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--ink-primary)" }}>
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2>Operating Model</h2>
            <p style={{ marginTop: "0.7rem", color: "var(--ink-secondary)" }}>{item.model}</p>

            <h2 style={{ marginTop: "2rem" }}>Evidence &amp; Impact</h2>
            <div
              className="cards-grid"
              style={{
                marginTop: "0.9rem",
                gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
              }}
            >
              {item.impact.map((m, idx) => (
                <div key={idx} className="prop-box" style={{ padding: "1rem" }}>
                  <div
                    className="tnum"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.55rem",
                      fontWeight: 700,
                      color: "var(--accent-primary)",
                      lineHeight: 1.1,
                    }}
                  >
                    {m.metric}
                  </div>
                  <div
                    style={{
                      fontSize: "0.83rem",
                      color: "var(--ink-secondary)",
                      marginTop: "0.35rem",
                    }}
                  >
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {sameTheme.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>Related Initiatives in {item.themeLabel}</h2>
              <Link className="link-arrow" to="/portfolio">
                Explore full directory
              </Link>
            </div>
            <div className="cards-grid">
              {sameTheme.map((rel) => (
                <article key={rel.id} className="prop-box" style={{ padding: "1.25rem" }}>
                  <div className="init-theme-label">{rel.relationship}</div>
                  <h3 style={{ margin: "0.25rem 0 0.4rem" }}>
                    <Link to={`/initiative?id=${rel.id}`}>{rel.name}</Link>
                  </h3>
                  <p style={{ fontSize: "0.88rem", color: "var(--ink-secondary)", margin: 0 }}>
                    {rel.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
