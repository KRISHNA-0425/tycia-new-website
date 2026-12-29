import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { TYCIA_DATA } from "../data/tyciaData";
import InitiativeCard from "../components/InitiativeCard";
import OscillatoryShelf from "../components/OscillatoryShelf";
import SdgSquareStrip from "../components/SdgSquareStrip";

export default function PortfolioPage() {
  const { themes, initiatives } = TYCIA_DATA;
  const [fTheme, setFTheme] = useState("all");
  const [fStage, setFStage] = useState("all");
  const [fGeo, setFGeo] = useState("all");
  const [fRel, setFRel] = useState("all");

  useEffect(() => {
    document.title = "Our Portfolio — TYCIA Foundation";
  }, []);

  const conflictTheme = themes.find((t) => t.id === "conflict");
  const eduTheme = themes.find((t) => t.id === "education");
  const cjTheme = themes.find((t) => t.id === "criminal-justice");

  const carouselThemes = [
    {
      num: "01",
      title: "Reimagining Access to Education",
      paragraphs: [
        "TYCIA designs education for children and young people whom mainstream schooling often fails to reach: children of migrant workers, girls in government schools, children in Himalayan villages, and young people in prisons and urban settlements. Each model begins with how learners live and what they will need next.",
        "We build future readiness through skills, exposure and STEM learning, with mentoring, career guidance and scholarships for girls. Our alternative schools serve girls and mountain communities, with room for music, meditation and mindfulness. Learning in prisons and neighbourhoods works to break cycles of crime and gender-based violence, while travel and exchange help young people grow into leaders and global citizens.",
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
        "Project Jazba addresses how communities living along the Line of Control in North Kashmir shaped by generational trauma, surveillance, and exclusion can rebuild identity and agency through local enterprise. The initiative identifies young people and women who wish to lead change within their own villages and supports them to design solution rooted in dignity and ownership.",
        "Jazba integrates direct capital support, three-stage enterprise training (startup, scale-up, sustainability), mental health support, and market linkages—demonstrating how economic empowerment and psychological restoration can work together in conflict-affected settings. All models are designed to be adaptable by local institutions and state programs.",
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
        "India's prisons are meant to reform and rehabilitate, yet most solutions are designed by people who have never lived inside them. Since 2017, TYCIA has been changing that, supporting people with lived experience of incarceration to lead, alongside young professionals, in identifying problems and building solutions.",
        "These models span learning spaces inside prisons, technology-enabled legal aid, peer mental health support, post-release guidance and work with men to prevent violence against women. Fellows also take on bail barriers, prisoners' rights and more humane prison design. The aim is to prove each model on the ground so that prison departments can adopt and sustain it.",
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
            <Link to="/">Home</Link> / <span>Our Portfolio</span>
          </div>
          <h1>
            <span className="accent">Our portfolio.</span>{" "}
            <span className="muted">Ideas born on the frontlines, built to stand on their own.</span>
          </h1>
          <p className="lead">
            Across 15+ years, TYCIA has founded, co-created, and incubated 18 initiatives spanning
            prison yards, Kashmir&rsquo;s borderlands, tribal schools, and STEM classrooms. Explore
            by three <em>Reimagining</em> themes or filter by stage and geography.
          </p>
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
      <section className="section section-soft" aria-labelledby="directory-heading">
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
