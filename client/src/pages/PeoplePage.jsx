import { useEffect } from "react";
import { Link } from "react-router-dom";
import { TYCIA_DATA } from "../data/tyciaData";

function LinkedinBtn({ person }) {
  if (!person.linkedin) return null;
  return (
    <a
      className="linkedin-link"
      href={person.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${person.name} on LinkedIn`}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
      <span>LinkedIn</span>
    </a>
  );
}

function Avatar({ person }) {
  const initials = person.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="team-avatar-wrap">
      {person.image ? (
        <div className="team-avatar">
          <img
            src={person.image}
            alt={person.name}
            loading="lazy"
            style={{ objectPosition: person.imagePosition || "center 14%" }}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/assets/img/avatar-placeholder.svg";
            }}
          />
        </div>
      ) : (
        <div className="team-avatar team-avatar--initials">{initials}</div>
      )}
      <span className="tycia-corner-logo tycia-corner-logo--sm" aria-hidden="true">
        <img src="/assets/logos/tycia-corner-logo.svg" alt="" />
      </span>
    </div>
  );
}

export default function PeoplePage() {
  const { people } = TYCIA_DATA;

  useEffect(() => {
    document.title = "People — Changemakers, Team & Ecosystem | TYCIA Foundation";
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>People</span>
          </div>
          <h1>
            <span className="accent">The builders.</span>{" "}
            <span className="muted">Change lasts when led by people closest to the issue.</span>
          </h1>
          <p className="lead">
            Former prisoners, Pathshala alumni, field practitioners, co-founders, and advisors&mdash;portrayed
            with dignity, never as passive beneficiaries.
          </p>
        </div>
      </section>

      {/* Changemakers & Founders */}
      <section className="section">
        <div className="container">
          <div className="section-header-stack">
            <h2>
              <span className="accent">Changemakers &amp; co-founders.</span>{" "}
              <span className="muted">Turning lived experience into enduring institutions.</span>
            </h2>
            <p className="lead" style={{ marginTop: "0.4rem" }}>
              Leaders who co-founded TYCIA or grew from inside its programmes to steward systems.
            </p>
          </div>
          <div className="cards-grid-4">
            {people.changemakers.map((p) => (
              <article key={p.name} className="person-card">
                <div className="person-portrait" style={{ backgroundColor: "#f5f5f7" }}>
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{ objectPosition: p.imagePosition || "center 16%" }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/assets/img/avatar-placeholder.svg";
                    }}
                  />
                  <span className="tycia-corner-logo" aria-hidden="true">
                    <img src="/assets/logos/tycia-corner-logo.svg" alt="" />
                  </span>
                </div>
                <div className="person-body">
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}>
                    <span className="badge badge-rel">{p.category}</span>
                    <LinkedinBtn person={p} />
                  </div>
                  <h3 style={{ marginTop: "0.55rem" }}>{p.name}</h3>
                  <div className="person-role">{p.role}</div>
                  <p style={{ fontSize: "0.91rem", color: "var(--ink-secondary)", margin: "0.25rem 0 0" }}>
                    {p.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core & Field Team */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>
                <span className="accent">Organisational stewards.</span>{" "}
                <span className="muted">56 full-time staff &amp; 100+ field practitioners.</span>
              </h2>
              <p className="lead" style={{ marginTop: "0.4rem", marginBottom: 0 }}>
                Grounded execution across Delhi NCR, Madhya Pradesh, and North India&rsquo;s prison
                corridors. <em>(Active 2026 titles tagged for HR confirmation prior to launch.)</em>
              </p>
            </div>
          </div>
          <div className="cards-grid">
            {people.team.map((t) => (
              <article key={t.name} className="person-card">
                <div className="person-body">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "0.55rem" }}>
                    <Avatar person={t} />
                    <div>
                      <h3 style={{ fontSize: "1.12rem", margin: 0 }}>{t.name}</h3>
                      <div className="person-role" style={{ margin: "2px 0 0" }}>
                        {t.role}
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: "0.89rem", color: "var(--ink-secondary)", margin: "0 0 0.5rem" }}>
                    {t.bio}
                  </p>
                  <div className="person-card-foot">
                    <span className="badge badge-geo">{t.status}</span>
                    <LinkedinBtn person={t} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Advisors, Co-Creators & Alumni */}
      <section className="section">
        <div className="container">
          <div className="section-header-stack">
            <h2>
              <span className="accent">Advisors &amp; alumni.</span>{" "}
              <span className="muted">Institutional co-creators and cross-border allies.</span>
            </h2>
            <p className="lead" style={{ marginTop: "0.4rem" }}>
              External governance partners, alumni founders, and global fellowship collaborations.
            </p>
          </div>
          <div className="cards-grid-2">
            {people.advisorsAlumni.map((a) => (
              <article
                key={a.name}
                className="prop-box"
                style={{ padding: "1.4rem", display: "flex", flexDirection: "column" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    marginBottom: "0.6rem",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                    <Avatar person={a} />
                    <div>
                      <h3 style={{ fontSize: "1.14rem", margin: 0 }}>{a.name}</h3>
                      <div className="person-role" style={{ margin: "2px 0 0" }}>
                        {a.role}
                      </div>
                    </div>
                  </div>
                  <LinkedinBtn person={a} />
                </div>
                <p style={{ fontSize: "0.91rem", color: "var(--ink-secondary)", margin: 0 }}>
                  {a.bio}
                </p>
              </article>
            ))}
          </div>

          <div className="prop-box highlight is-centered-card" style={{ marginTop: "2rem", padding: "1.65rem" }}>
            <h3>Consent-Led Storytelling Commitment</h3>
            <p style={{ margin: "0.45rem 0 0", fontSize: "0.93rem", color: "var(--ink-primary)" }}>
              Every portrait, name, biography, and field quote on TYCIA&rsquo;s website is published
              with informed consent. Where an initiative operates in sensitive environments (prisons
              or border zones), we protect individual privacy while elevating collective community
              agency.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
