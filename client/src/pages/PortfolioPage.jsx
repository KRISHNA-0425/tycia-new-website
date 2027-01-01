import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { TYCIA_DATA } from "../data/tyciaData";
import InitiativeCard from "../components/InitiativeCard";
import OscillatoryShelf from "../components/OscillatoryShelf";
import SdgSquareStrip from "../components/SdgSquareStrip";

export default function PortfolioPage() {
  const { themes, initiatives, incubationStages, supportMenu } = TYCIA_DATA;
  const [fTheme, setFTheme] = useState("all");
  const [fStage, setFStage] = useState("all");
  const [fGeo, setFGeo] = useState("all");
  const [fRel, setFRel] = useState("all");

  useEffect(() => {
    document.title = "Portfolio & Incubation — TYCIA Foundation";
  }, []);

  const conflictTheme = themes.find((t) => t.id === "conflict");
  const eduTheme = themes.find((t) => t.id === "education");
  const cjTheme = themes.find((t) => t.id === "criminal-justice");

  const carouselThemes = [
    {
      num: "01",
      title: "Reimagining Access to Education",
      paragraphs: [
        "Context-first education for migrant children, government-school girls, Himalayan villages, and youth in prisons.",
        "We build future readiness through STEM mentoring, scholarships, alternative schools, and leadership exchange.",
      ],
      heroImage: eduTheme.heroImage,
      themeHref: "/theme?theme=education",
      siteUrl: "https://www.projectunlearn.in/",
      items: initiatives.filter((i) => i.theme === "education" || i.theme === "youth"),
      sdgs: [4, 5, 1, 8, 9, 10, 17],
    },
    {
      num: "02",
      title: conflictTheme.title,
      paragraphs: [
        "Project Jazba equips youth and women along North Kashmir’s Line of Control to build village-owned enterprises.",
        "It pairs direct capital, 3-stage enterprise training, mental health care, and market linkages.",
      ],
      heroImage: conflictTheme.heroImage,
      themeHref: "/theme?theme=conflict",
      siteUrl: "https://www.projectjazba.com/",
      items: initiatives.filter((i) => i.theme === "conflict"),
      sdgs: [8],
    },
    {
      num: "03",
      title: cjTheme.title,
      paragraphs: [
        "Since 2017, TYCIA has backed people with lived experience of incarceration to lead prison reform alongside young professionals.",
        "Models span prison schools, legal aid, mental health, post-release helplines, and prevention work with men.",
      ],
      heroImage: cjTheme.heroImage,
      themeHref: "/theme?theme=criminal-justice",
      siteUrl: "https://www.projectsecondchance.in/",
      items: initiatives.filter((i) => i.theme === "criminal-justice"),
      sdgs: [16, 10, 4, 5, 3, 8, 13],
    },
  ];

  const filtered = initiatives.filter((item) => {
    if (fTheme !== "all" && item.theme !== fTheme) return false;
    if (fStage !== "all" && item.stage.toLowerCase() !== fStage.toLowerCase()) return false;
    if (fGeo !== "all" && item.geography !== fGeo) return false;
    if (fRel !== "all" && item.relationship !== fRel) return false;
    return true;
  });

  const resetFilters = () => {
    setFTheme("all");
    setFStage("all");
    setFGeo("all");
    setFRel("all");
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Portfolio &amp; Incubation</span>
          </div>
          <h1>
            <span className="accent">How we incubate &amp; our portfolio.</span>{" "}
            <span className="muted">From a restless local spark to an independent movement.</span>
          </h1>
          <p className="lead">
            Patient trust, seed capital, and everyday operational scaffolding across 18 initiatives
            incubated in prisons, Kashmir&rsquo;s borderlands, tribal schools, and STEM classrooms.
          </p>
        </div>
      </section>

      {/* How We Incubate: 7-Stage Pathway */}
      <section className="section" id="incubation">
        <div className="container">
          <div className="section-header-stack">
            <span className="ngo-eyebrow ngo-mono-label">Before &middot; During &middot; After</span>
            <h2>
              <span className="accent">How we incubate — seven stages.</span>{" "}
              <span className="muted">From deep field discovery to durable transition &amp; scale.</span>
            </h2>
            <p className="lead" style={{ marginTop: "0.4rem" }}>
              Every initiative moves at the pace its terrain demands.
            </p>
          </div>

          <div className="ngo-phase-grid">
            <article className="ngo-phase-card">
              <span className="ngo-mono-label" style={{ color: "var(--apple-muted)" }}>
                Before &middot; Stages 01–02
              </span>
              <h3>Discovery &amp; Grounding</h3>
              <p>Deep field listening, trusting proximate leaders, and framing real structural problems.</p>
            </article>
            <article className="ngo-phase-card">
              <span className="ngo-mono-label" style={{ color: "var(--apple-muted)" }}>
                During &middot; Stages 03–05
              </span>
              <h3>Capital &amp; Scaffolding</h3>
              <p>Patient seed funding, legal hosting, financial stewardship, and operational co-creation.</p>
            </article>
            <article className="ngo-phase-card">
              <span className="ngo-mono-label" style={{ color: "var(--apple-muted)" }}>
                After &middot; Stages 06–07
              </span>
              <h3>Transition &amp; Scale</h3>
              <p>Graduating independent community institutions or embedding models in public systems.</p>
            </article>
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
              Practical legal, financial, and strategic capabilities unlocked when leaders take charge.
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

      {/* Primary Entry: Three 'Reimagining' Themes Horizontal Oscillatory Carousel */}
      <section className="section shelf-section">
        <div className="container">
          <div className="section-header" style={{ padding: 0, marginBottom: "20px" }}>
            <div>
              <h2>
                <span className="accent">Three themes.</span>{" "}
                <span className="muted">
                  Reimagining conflict regions, access to education &amp; youth, and criminal
                  justice.
                </span>
              </h2>
              <p className="lead" style={{ marginTop: "0.4rem", marginBottom: 0 }}>
                Primary entry points connecting TYCIA&rsquo;s active programmes, co-created
                institutions, and field learning.
              </p>
            </div>
          </div>
        </div>

        <OscillatoryShelf defaultStride={580}>
          {carouselThemes.map((t) => {
            const names = t.items.map((i) => i.name).join(" · ");
            return (
              <article key={t.num} className="init-card theme-carousel-card">
                <div className="init-thumb">
                  <img src={t.heroImage} alt={t.title} loading="lazy" />
                </div>
                <div className="init-body">
                  <div className="theme-card-top-row">
                    <div className="init-theme-label tnum">
                      THEME {t.num} &middot; {t.items.length} INITIATIVE
                      {t.items.length > 1 ? "S" : ""}
                    </div>
                    <a
                      className="link-arrow theme-card-ext"
                      href={t.siteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      See the theme &#8599;
                    </a>
                  </div>
                  <h3>
                    <Link to={t.themeHref}>{t.title}</Link>
                  </h3>
                  {t.paragraphs.map((p, idx) => (
                    <p key={idx} className="init-desc">
                      {p}
                    </p>
                  ))}
                  <div className="init-meta">
                    <div>
                      <strong>Portfolio nested here:</strong> {names}
                    </div>
                  </div>
                </div>
                <SdgSquareStrip sdgs={t.sdgs.slice(0, t.items.length)} />
              </article>
            );
          })}
        </OscillatoryShelf>
      </section>

      {/* Filterable Full Portfolio Directory */}
      <section className="section section-soft" id="directory" aria-labelledby="directory-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 id="directory-heading">
                <span className="accent">Full portfolio directory.</span>{" "}
                <span className="muted">Every initiative, every role honestly named.</span>
              </h2>
              <p className="lead" style={{ marginTop: "0.4rem", marginBottom: 0 }}>
                Every programme carries an explicit relationship label and lifecycle stage&mdash;so
                historical pilots and co-created institutions stand transparently side by side.
              </p>
            </div>
            <div style={{ fontWeight: 600, color: "var(--accent-primary)" }}>
              Showing {filtered.length} of {initiatives.length} initiatives
            </div>
          </div>

          <div className="filter-panel" role="region" aria-label="Filter portfolio initiatives">
            <div className="filter-field">
              <label htmlFor="f-theme">Theme</label>
              <select id="f-theme" value={fTheme} onChange={(e) => setFTheme(e.target.value)}>
                <option value="all">All themes</option>
                <option value="conflict">01. Reimagining Regions of Conflict</option>
                <option value="education">02. Access to Education</option>
                <option value="youth">03. Reimagining Youth Leadership</option>
                <option value="criminal-justice">04. Reimagining Criminal Justice</option>
                <option value="legacy">Legacy &amp; Sister Platforms</option>
              </select>
            </div>
            <div className="filter-field">
              <label htmlFor="f-stage">Stage</label>
              <select id="f-stage" value={fStage} onChange={(e) => setFStage(e.target.value)}>
                <option value="all">All stages</option>
                <option value="Seeded / Launched">Seeded / Launched</option>
                <option value="Incubating">Incubating</option>
                <option value="Strengthening">Strengthening</option>
                <option value="Scaling">Scaling</option>
                <option value="Independent / Alumni">Independent / Alumni</option>
                <option value="Concluded / Legacy">Concluded / Legacy</option>
              </select>
            </div>
            <div className="filter-field">
              <label htmlFor="f-geo">Geography</label>
              <select id="f-geo" value={fGeo} onChange={(e) => setFGeo(e.target.value)}>
                <option value="all">All geographies</option>
                <option value="Delhi">Delhi</option>
                <option value="Jammu & Kashmir">Jammu &amp; Kashmir</option>
                <option value="Madhya Pradesh">Madhya Pradesh</option>
                <option value="Uttarakhand">Uttarakhand</option>
                <option value="North India">North India</option>
                <option value="US–India">US–India</option>
              </select>
            </div>
            <div className="filter-field">
              <label htmlFor="f-rel">TYCIA Relationship</label>
              <select id="f-rel" value={fRel} onChange={(e) => setFRel(e.target.value)}>
                <option value="all">All relationships</option>
                <option value="Founded by TYCIA">Founded by TYCIA</option>
                <option value="Co-created">Co-created</option>
                <option value="Incubated / accelerated">Incubated / accelerated</option>
                <option value="Enabled / supported">Enabled / supported</option>
                <option value="Partnered / implemented">Partnered / implemented</option>
                <option value="Alumni / independent">Alumni / independent</option>
                <option value="Legacy / concluded">Legacy / concluded</option>
              </select>
            </div>
            <div>
              <button className="btn btn-outline" type="button" onClick={resetFilters}>
                Reset
              </button>
            </div>
          </div>

          <div className="cards-grid">
            {filtered.length === 0 ? (
              <div className="prop-box col-span-full p-8 text-center">
                No initiatives match those combined filters.{" "}
                <button
                  className="btn btn-outline ml-2"
                  type="button"
                  onClick={resetFilters}
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filtered.map((item) => <InitiativeCard key={item.id} item={item} />)
            )}
          </div>
        </div>
      </section>

      {/* Relationship Taxonomy Legend */}
      <section className="section">
        <div className="container">
          <div className="section-header-stack">
            <h2>
              <span className="accent">Relationship taxonomy.</span>{" "}
              <span className="muted">How we credit founders, partners &amp; institutional roles.</span>
            </h2>
            <p className="lead" style={{ marginTop: "0.4rem" }}>
              Accuracy builds credibility. Every initiative profile states TYCIA&rsquo;s exact
              historical and current role.
            </p>
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: "24%" }}>Relationship Label</th>
                  <th>Editorial Rule</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="badge badge-rel">Founded by TYCIA</span></td>
                  <td>TYCIA originated the idea and established the initiative. Founder/leadership and current ownership are stated clearly.</td>
                </tr>
                <tr>
                  <td><span className="badge badge-rel">Co-created</span></td>
                  <td>TYCIA and one or more leaders or institutional partners jointly designed and launched the initiative.</td>
                </tr>
                <tr>
                  <td><span className="badge badge-rel">Incubated / accelerated</span></td>
                  <td>An existing leader or initiative received structured support to strengthen its model, organisation, or scale.</td>
                </tr>
                <tr>
                  <td><span className="badge badge-rel">Enabled / supported</span></td>
                  <td>TYCIA provided a defined contribution such as capital, mentoring, systems, technical support, or networks.</td>
                </tr>
                <tr>
                  <td><span className="badge badge-rel">Partnered / implemented</span></td>
                  <td>TYCIA worked alongside another institution to deliver a defined programme or intervention.</td>
                </tr>
                <tr>
                  <td><span className="badge badge-stage">Alumni / independent</span></td>
                  <td>The initiative has moved into a more autonomous phase while retaining a documented ecosystem relationship.</td>
                </tr>
                <tr>
                  <td><span className="badge badge-legacy">Legacy / concluded</span></td>
                  <td>The work is no longer active as a current flagship, but remains part of TYCIA&rsquo;s institutional learning and history.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
