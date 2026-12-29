import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { TYCIA_DATA } from "../data/tyciaData";
import InitiativeCard from "../components/InitiativeCard";

export default function ThemePage() {
  const [searchParams] = useSearchParams();
  const themeId = searchParams.get("theme") || "conflict";
  const { themes, initiatives } = TYCIA_DATA;
  const t = themes.find((x) => x.id === themeId) || themes[0];
  const items = initiatives.filter((i) => i.theme === t.id);

  useEffect(() => {
    document.title = `${t.num}. ${t.title} — TYCIA Foundation`;
  }, [t]);

  const primary = items.filter((i) => i.cjPrimary);
  const secondary = items.filter((i) => !i.cjPrimary);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/portfolio">Our Portfolio</Link> /{" "}
            <span>{t.title}</span>
          </div>
          <h1>
            {t.num}. {t.title}
          </h1>
          <p className="lead">{t.subtitle}</p>
          <div className="btn-group" style={{ marginTop: "1.4rem" }}>
            {themes.map((x) => (
              <Link
                key={x.id}
                className={`btn ${x.id === t.id ? "btn-primary" : "btn-outline"}`}
                to={`/theme?theme=${x.id}`}
                style={{ padding: "0.45rem 0.85rem", fontSize: "0.84rem" }}
              >
                {x.num}. {x.title.replace("Reimagining ", "")}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container prop-grid">
          <div>
            <h2>The Challenge &amp; Context</h2>
            <p style={{ marginTop: "0.8rem", color: "var(--ink-secondary)" }}>{t.challenge}</p>
          </div>
          <div className="prop-box highlight" style={{ padding: "1.5rem" }}>
            <h3>TYCIA&rsquo;s Incubator Approach</h3>
            <p style={{ marginTop: "0.65rem", color: "var(--ink-primary)", marginBottom: 0 }}>
              {t.approach}
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          {t.id === "criminal-justice" ? (
            <>
              <div className="section-header">
                <div>
                  <h2>Primary Initiatives</h2>
                  <p className="lead" style={{ marginTop: "0.4rem", marginBottom: 0 }}>
                    Flagship criminal-justice programmes anchoring the portfolio.
                  </p>
                </div>
              </div>
              <div className="cards-grid-2" style={{ marginBottom: "3rem" }}>
                {primary.map((item) => (
                  <InitiativeCard key={item.id} item={item} />
                ))}
              </div>

              <div className="section-header">
                <div>
                  <h2>Other Prison Reform &amp; Reintegration Initiatives</h2>
                  <p className="lead" style={{ marginTop: "0.4rem", marginBottom: 0 }}>
                    Complementary schools, helplines, legal aid, and restorative interventions
                    nested within the criminal justice ecosystem.
                  </p>
                </div>
              </div>
              <div className="cards-grid">
                {secondary.map((item) => (
                  <InitiativeCard key={item.id} item={item} />
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="section-header">
                <div>
                  <h2>Initiatives Under {t.title}</h2>
                  <p className="lead" style={{ marginTop: "0.4rem", marginBottom: 0 }}>
                    Select any card for a complete profile, TYCIA&rsquo;s contribution, verified
                    indicators, and external microsite links.
                  </p>
                </div>
              </div>
              <div className={items.length === 1 ? "cards-grid-2" : "cards-grid"}>
                {items.map((item) => (
                  <InitiativeCard key={item.id} item={item} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="leader-feature">
            <div className="leader-photo">
              <img src={t.heroImage} alt={`${t.title} documentary photograph`} />
            </div>
            <div className="leader-content">
              <div className="tag-row" style={{ marginBottom: "0.85rem" }}>
                <span className="badge badge-rel">Leader &amp; Field Voice</span>
              </div>
              <blockquote className="leader-quote">&ldquo;{t.leaderQuote.quote}&rdquo;</blockquote>
              <p style={{ fontWeight: 600, marginBottom: "0.2rem" }}>{t.leaderQuote.author}</p>
              <p style={{ fontSize: "0.88rem", color: "var(--ink-muted)", marginBottom: 0 }}>
                {t.leaderQuote.role}
              </p>
            </div>
          </article>
        </div>
      </section>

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
          <div style={{ maxWidth: "65ch" }}>
            <h2>Evidence of Change</h2>
            <p className="lead" style={{ marginTop: "0.65rem", marginBottom: 0 }}>
              {t.evidence}
            </p>
          </div>
          <div className="btn-group">
            <Link className="btn btn-ember" to="/partner">
              Partner on this theme
            </Link>
            <Link className="btn btn-outline" to="/portfolio">
              Back to full portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
