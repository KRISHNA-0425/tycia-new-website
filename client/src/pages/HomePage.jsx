import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { TYCIA_DATA } from "../data/tyciaData";
import { formatDomain } from "../utils/format";
import OscillatoryShelf from "../components/OscillatoryShelf";

const CARD_META = {
  "project-jazba": { isDark: true, bg: "#14181c" },
  "second-chance": { isDark: false, bg: "#fbf2d5" },
  pathshala: { isDark: false, bg: "#ffffff" },
  unlearn: { isDark: true, bg: "#1c1018" },
  "project-rihai": { isDark: false, bg: "#eaf4ff" },
  "eco-reform": { isDark: false, bg: "#e2f5ea" },
  "wings-for-her": { isDark: false, bg: "#fbf2d5" },
  "leadership-collective": { isDark: false, bg: "#fceef3" },
};

const SHELF_ORDER = [
  "project-jazba",
  "second-chance",
  "pathshala",
  "unlearn",
  "project-rihai",
  "eco-reform",
  "wings-for-her",
  "leadership-collective",
];

const DIFF_DETAILS = {
  protagonists: {
    meta: "TYCIA Incubator Principle",
    title: "Proximate leaders are the protagonists.",
    body: [
      "Rather than parachuting external blueprints into communities, TYCIA invests early in people with lived proximity to the challenge—former prisoners, border-village youth, Korku educators, and first-generation college students.",
      "TYCIA provides the institutional scaffolding—legal hosting, seed grants, financial stewardship, and partner networks—so proximate leaders govern the initiatives they start.",
    ],
    link: { to: "/about", label: "Read our Theory of Change" },
  },
  capital: {
    meta: "Mobilised Since 2010",
    title: "USD $5M+ deployed across India.",
    body: [
      "Since October 2010, TYCIA has mobilised and deployed over USD $5M across charitable philanthropy, fellowships, corporate partnerships, and earned revenue across direct-to-community models.",
      "Funding flows patiently to stage-zero ideas and long-horizon institution building rather than short single-cycle reporting.",
    ],
    link: { to: "/partner", label: "Explore institutional partnerships" },
  },
  team: {
    meta: "Institutional Capacity",
    title: "56 full-time staff & 100+ grassroots practitioners.",
    body: [
      "Across New Delhi headquarters, prison reformation hubs in North India, rural schools in Madhya Pradesh, and enterprise cells in North Kashmir, TYCIA operates through grounded field practitioners—including programme alumni who now lead core functions.",
    ],
    link: { to: "/people", label: "Meet the Changemakers & Team" },
  },
  prison: {
    meta: "Reimagining Criminal Justice",
    title: "11,500+ incarcerated & formerly incarcerated lives reached.",
    body: [
      "Co-created in 2017 alongside Delhi Prisons (Tihar), the Second Chance ecosystem spans the Second Chance Fellowship, Project Unlearn, Kunji Helpline, Better Life Prison School, Project Rihai, Alternative Learning Track (ALT), and Eco Reform.",
    ],
    link: { to: "/theme?theme=criminal-justice", label: "Explore Reimagining Criminal Justice" },
  },
  pathshala: {
    meta: "Reimagining Education",
    title: "6,000+ students & 42 replication sites.",
    body: [
      "Founded in Dwarka in 2010 as TYCIA’s first programme, Pathshala pioneered bridge education and dignity-first mainstreaming—creating 42 community replication sites and nurturing alumni like Ankit, who rose from a student to TYCIA’s Finance Head.",
    ],
    link: { to: "/initiative?id=pathshala", label: "View Pathshala profile" },
  },
  kashmir: {
    meta: "Reimagining Regions of Conflict",
    title: "200+ enterprises across Kupwara & border villages.",
    body: [
      "Project Jazba builds hyper-local entrepreneurship, livelihood cafes, and institutional dignity along North Kashmir’s border regions—reaching 8,000+ residents between 2021 and 2026.",
    ],
    link: { to: "/initiative?id=project-jazba", label: "View Project Jazba profile" },
  },
};

const STORY_META = {
  "decentralising-philanthropy": { img: "/assets/img/fundable-cover.jpg", bg: "#ffffff" },
  "climate-extreme-poverty": { img: "/assets/img/social-farm-cover.png", bg: "#fbf2d5" },
  "noor-ayesha-story": { img: "/assets/img/unnati-1.jpg", bg: "#eaf4ff" },
  "disha-story": { img: "/assets/img/digital-mount-1.jpg", bg: "#fceef3" },
  "social-farm-learning": { img: "/assets/img/korku-1.jpg", bg: "#e2f5ea" },
  "tedx-talks": { img: "/assets/img/youth-1.jpg", bg: "#ffffff" },
};

const ARROW_SVG = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const PLUS_SVG = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export default function HomePage() {
  const { initiatives, incubationStages, insights } = TYCIA_DATA;
  const shelfItems = SHELF_ORDER.map((id) => initiatives.find((i) => i.id === id)).filter(Boolean);

  const [activeSeg, setActiveSeg] = useState(0);
  const [modalContent, setModalContent] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    document.title = "TYCIA Foundation — Backing People Who Build Solutions";
  }, []);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (modalContent && typeof dlg.showModal === "function" && !dlg.open) {
      dlg.showModal();
    } else if (!modalContent && dlg.open) {
      dlg.close();
    }
  }, [modalContent]);

  const openDiffModal = (key) => {
    const item = DIFF_DETAILS[key];
    if (item) setModalContent(item);
  };

  const openStoryModal = (post) => {
    setModalContent({
      meta: `${post.type} · ${post.author} · ${post.geography}`,
      title: post.title,
      body: post.body,
      link: { to: "/insights", label: "Explore all Insights & Stories" },
    });
  };

  const activeStage = incubationStages[activeSeg];

  return (
    <>
      {/* Pure White Announcement Ribbon */}
      <div className="apple-ribbon">
        Fifteen years of backing courage close to the ground — from Tihar prison cells to
        Kashmir&rsquo;s border villages.{" "}
        <Link to="/portfolio">Explore all 18 initiatives &rsaquo;</Link>
      </div>

      {/* Hero Header + Help Stack + Category Strip */}
      <section className="apple-store-hero">
        <div className="container">
          <div className="store-hero-grid">
            <h1 className="store-hero-title">
              <span className="accent">TYCIA Foundation.</span>{" "}
              <span className="muted">Turning lived experience into lasting institutions.</span>
            </h1>

            <div className="store-help-stack">
              <div className="store-help-item">
                <div className="store-help-avatar">
                  <img src="/assets/img/saanchi-team.webp" alt="Saanchi Marwaha, Co-Founder & CEO" />
                </div>
                <div>
                  <strong>Have a spark or shared mission?</strong>
                  <Link to="/partner">Partner with TYCIA &#8599;</Link>
                </div>
              </div>
              <div className="store-help-item">
                <div className="store-help-avatar" style={{ background: "#ffffff", padding: "5px" }}>
                  <img src="/assets/logos/tycia-logo.png" alt="TYCIA emblem" style={{ objectFit: "contain" }} />
                </div>
                <div>
                  <strong>Inside our 7-stage model</strong>
                  <Link to="/how-we-incubate">See how we incubate &#8599;</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Borderless Apple Product-Rail Style Category Strip */}
          <nav className="category-rail" aria-label="Explore by category">
            <Link className="cat-tile" to="/theme?theme=conflict">
              <div className="cat-thumb">
                <img src="/assets/img/jazba-cover.jpg" alt="Regions of Conflict" />
              </div>
              <span className="cat-label">Conflict Regions</span>
            </Link>
            <Link className="cat-tile" to="/theme?theme=education">
              <div className="cat-thumb">
                <img src="/assets/img/livelihood-1.jpg" alt="Education" />
              </div>
              <span className="cat-label">Education</span>
            </Link>
            <Link className="cat-tile" to="/theme?theme=youth">
              <div className="cat-thumb">
                <img src="/assets/img/youth-1.jpg" alt="Youth Leadership" />
              </div>
              <span className="cat-label">Youth Leadership</span>
            </Link>
            <Link className="cat-tile" to="/theme?theme=criminal-justice">
              <div className="cat-thumb">
                <img src="/assets/img/second-chance-cover.jpg" alt="Criminal Justice" />
              </div>
              <span className="cat-label">Criminal Justice</span>
            </Link>
            <Link className="cat-tile" to="/how-we-incubate">
              <div className="cat-thumb">
                <img src="/assets/img/pagdandi-1.jpg" alt="How We Incubate" />
              </div>
              <span className="cat-label">Incubation</span>
            </Link>
            <Link className="cat-tile" to="/people">
              <div className="cat-thumb">
                <img src="/assets/img/mohit-team.webp" alt="People" style={{ objectPosition: "center 18%" }} />
              </div>
              <span className="cat-label">People</span>
            </Link>
            <Link className="cat-tile" to="/insights">
              <div className="cat-thumb">
                <img src="/assets/img/unnati-1.jpg" alt="Insights and Stories" />
              </div>
              <span className="cat-label">Insights</span>
            </Link>
            <Link className="cat-tile" to="/support">
              <div className="cat-thumb">
                <img src="/assets/img/fundable-cover.jpg" alt="Support TYCIA" />
              </div>
              <span className="cat-label">Support TYCIA</span>
            </Link>
          </nav>
        </div>
      </section>

      {/* SHELF 1: THE PORTFOLIO */}
      <section className="shelf-section reveal" aria-labelledby="shelf-latest-heading">
        <div className="container">
          <h2 className="shelf-heading" id="shelf-latest-heading">
            The portfolio.{" "}
            <span className="muted">Ideas born on the frontlines, built to stand on their own.</span>
          </h2>
        </div>

        <OscillatoryShelf modalOpen={Boolean(modalContent)} defaultStride={420}>
          {shelfItems.map((item) => {
            const style = CARD_META[item.id] || { isDark: false, bg: "#ffffff" };
            const fitClass = item.imageFit === "contain" ? "apple-card--contain" : "";
            return (
              <article
                key={item.id}
                className={`apple-card ${style.isDark ? "is-dark" : "apple-card--orange-eyebrow"} ${fitClass}`}
                style={{ "--card-bg": style.bg }}
              >
                <Link
                  className="apple-card-cover-link"
                  to={`/initiative?id=${item.id}`}
                  aria-label={`View ${item.name} profile`}
                />
                <div className="apple-card-copy">
                  <div className="apple-card-eyebrow">
                    {item.relationship} &middot; {item.geography}
                  </div>
                  <h3 className="apple-card-title">{item.name}</h3>
                  <p className="apple-card-sub">
                    {item.impact[0].metric} &mdash; {item.impact[0].label}
                  </p>
                </div>
                <div className="apple-card-media">
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                </div>
                {item.externalUrl && (
                  <a
                    className="apple-card-ext-pill"
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {formatDomain(item.externalUrl)} &#8599;
                  </a>
                )}
                <span className="apple-card-circle" aria-hidden="true">
                  {ARROW_SVG}
                </span>
              </article>
            );
          })}
        </OscillatoryShelf>
      </section>

      {/* SHELF 2: THE TYCIA DIFFERENCE */}
      <section className="shelf-section reveal" aria-labelledby="shelf-diff-heading">
        <div className="container">
          <h2 className="shelf-heading" id="shelf-diff-heading">
            The TYCIA difference.{" "}
            <span className="muted">
              We don&rsquo;t parachute answers in — we back the builders already there.
            </span>
          </h2>
        </div>

        <OscillatoryShelf modalOpen={Boolean(modalContent)} defaultStride={333}>
          {/* Lead 400x500 Studio Feature Card */}
          <Link className="apple-card is-dark" to="/about" style={{ "--card-bg": "#1c1018" }}>
            <div className="apple-card-copy">
              <div className="apple-card-eyebrow">Our Conviction</div>
              <h3 className="apple-card-title">
                Bet on the person with scars, not the polish of a pitch deck.
              </h3>
              <p className="apple-card-sub">
                Agency over charity. Trust over control &mdash; since October 2010.
              </p>
            </div>
            <div className="apple-card-media">
              <img src="/assets/img/korku-1.jpg" alt="Grassroots field collaboration" loading="lazy" />
            </div>
            <span className="apple-card-circle" aria-hidden="true">
              {ARROW_SVG}
            </span>
          </Link>

          {/* Stack Column 1 */}
          <div className="diff-stack-col">
            <button
              className="diff-mini-card tone-cream"
              type="button"
              onClick={() => openDiffModal("protagonists")}
            >
              <div className="diff-mini-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="5" />
                  <path d="M20 21a8 8 0 0 0-16 0" />
                </svg>
              </div>
              <h3>Proximate leaders step forward; TYCIA holds the institutional scaffolding.</h3>
              <span className="diff-mini-plus" aria-hidden="true">+</span>
            </button>

            <button
              className="diff-mini-card tone-sky"
              type="button"
              onClick={() => openDiffModal("capital")}
            >
              <div className="diff-mini-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h3>USD $5M+ moved patiently into stage-zero grassroots ideas since 2010.</h3>
              <span className="diff-mini-plus" aria-hidden="true">+</span>
            </button>
          </div>

          {/* Stack Column 2 */}
          <div className="diff-stack-col">
            <button
              className="diff-mini-card tone-lilac"
              type="button"
              onClick={() => openDiffModal("team")}
            >
              <div className="diff-mini-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3>56 full-time stewards &amp; 100+ field practitioners turning grit into systems.</h3>
              <span className="diff-mini-plus" aria-hidden="true">+</span>
            </button>

            <button
              className="diff-mini-card tone-mint"
              type="button"
              onClick={() => openDiffModal("prison")}
            >
              <div className="diff-mini-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3>11,500+ incarcerated &amp; released lives reclaiming dignity across North India.</h3>
              <span className="diff-mini-plus" aria-hidden="true">+</span>
            </button>
          </div>

          {/* Stack Column 3 */}
          <div className="diff-stack-col">
            <button
              className="diff-mini-card tone-plum"
              type="button"
              onClick={() => openDiffModal("pathshala")}
            >
              <div className="diff-mini-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <h3>6,000+ first-gen children entering classrooms through 42 bridge sites.</h3>
              <span className="diff-mini-plus" aria-hidden="true">+</span>
            </button>

            <button
              className="diff-mini-card tone-peach"
              type="button"
              onClick={() => openDiffModal("kashmir")}
            >
              <div className="diff-mini-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3v18h18" />
                  <path d="m19 9-5 5-4-4-3 3" />
                </svg>
              </div>
              <h3>200+ rural &amp; border enterprises sparked along Kupwara&rsquo;s Line of Control.</h3>
              <span className="diff-mini-plus" aria-hidden="true">+</span>
            </button>
          </div>
        </OscillatoryShelf>
      </section>

      {/* SECTION 3: HOW WE INCUBATE (SEGMENTED 7-STAGE APPLE SHOWCASE) */}
      <section className="shelf-section reveal" aria-labelledby="apple-inc-heading">
        <div className="container">
          <h2 className="shelf-heading" id="apple-inc-heading">
            How we incubate.{" "}
            <span className="muted">From a restless local spark to an independent movement.</span>
          </h2>

          <div className="apple-showcase-box">
            <div className="apple-seg-bar" role="tablist">
              {incubationStages.map((s, i) => (
                <button
                  key={s.num}
                  className={`apple-seg-btn${i === activeSeg ? " is-active" : ""}`}
                  type="button"
                  role="tab"
                  aria-selected={i === activeSeg}
                  onClick={() => setActiveSeg(i)}
                >
                  {s.num}. {s.title}
                </button>
              ))}
            </div>
            <div className="apple-seg-panel" role="tabpanel">
              <div>
                <div style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", color: "var(--apple-orange)", marginBottom: "6px" }}>
                  Stage {activeStage.num} of 07
                </div>
                <h3 style={{ fontSize: "28px", fontWeight: 600, margin: "0 0 10px", letterSpacing: "-0.02em", color: "var(--apple-ink)" }}>
                  {activeStage.title} &mdash; {activeStage.subtitle}
                </h3>
                <p style={{ fontSize: "16px", color: "var(--apple-muted)", margin: "0 0 18px" }}>
                  {activeStage.what}
                </p>
                <Link className="link-arrow" to="/how-we-incubate">
                  See full 9-point support menu &rsaquo;
                </Link>
              </div>
              <div className="apple-seg-note">
                <div style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", color: "var(--apple-muted)", marginBottom: "6px" }}>
                  Field Precedent
                </div>
                <p style={{ fontSize: "15px", color: "var(--apple-ink)", margin: 0 }}>
                  {activeStage.examples}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHELF 4: FIELD STORIES & PERSPECTIVES */}
      <section className="shelf-section reveal" aria-labelledby="shelf-stories-heading">
        <div className="container">
          <h2 className="shelf-heading" id="shelf-stories-heading">
            Stories and learning.{" "}
            <span className="muted">Dispatches from classrooms, prison yards, and border cafes.</span>
          </h2>
        </div>

        <OscillatoryShelf modalOpen={Boolean(modalContent)} defaultStride={420}>
          <Link className="apple-card is-dark" to="/people" style={{ "--card-bg": "#141518" }}>
            <div className="apple-card-copy">
              <div className="apple-card-eyebrow">Alumni to Steward &middot; Pathshala</div>
              <h3 className="apple-card-title">
                He walked into a bridge school as a child. Today he leads finance.
              </h3>
              <p className="apple-card-sub">
                Trace how Pathshala alumni steward the institution from within
              </p>
            </div>
            <div className="apple-card-media">
              <img
                src="/assets/img/story-hero.jpg"
                alt="Pathshala founders and learners"
                loading="lazy"
                style={{ objectPosition: "center 35%" }}
              />
            </div>
            <span className="apple-card-circle" aria-hidden="true">
              {ARROW_SVG}
            </span>
          </Link>

          {insights.map((post) => {
            const cfg = STORY_META[post.id] || { img: "/assets/img/story-hero.jpg", bg: "#ffffff" };
            return (
              <a
                key={post.id}
                className="apple-card apple-card--orange-eyebrow"
                href={`#${post.id}`}
                style={{ "--card-bg": cfg.bg }}
                onClick={(e) => {
                  e.preventDefault();
                  openStoryModal(post);
                }}
              >
                <div className="apple-card-copy">
                  <div className="apple-card-eyebrow">
                    {post.type} &middot; {post.geography}
                  </div>
                  <h3 className="apple-card-title" style={{ fontSize: "21px" }}>
                    {post.title}
                  </h3>
                  <p className="apple-card-sub" style={{ fontSize: "14px" }}>
                    {post.author} &middot; Read essay
                  </p>
                </div>
                <div className="apple-card-media">
                  <img src={cfg.img} alt={post.title} loading="lazy" />
                </div>
                <span className="apple-card-circle" aria-hidden="true">
                  {PLUS_SVG}
                </span>
              </a>
            );
          })}
        </OscillatoryShelf>
      </section>

      {/* SECTION 5: GLOBAL RECOGNITION & QUICK LINKS */}
      <section className="shelf-section reveal" style={{ paddingBottom: "36px" }}>
        <div className="container">
          <h2 className="shelf-heading">
            Global recognition.{" "}
            <span className="muted">Fellowships backing the courage of our changemakers.</span>
          </h2>

          <div
            className="logos-strip"
            style={{ marginBottom: "44px" }}
            aria-label="Recognition and fellowship institutions"
          >
            <img src="/assets/logos/obama.webp" alt="Obama Foundation Scholars" />
            <img src="/assets/logos/ashoka.png" alt="Ashoka Fellow" />
            <img src="/assets/logos/salzburg.png" alt="Salzburg Global Seminar" />
            <img src="/assets/logos/swedish-institute.webp" alt="Swedish Institute" />
            <img src="/assets/logos/aif.png" alt="American India Foundation" />
            <img src="/assets/logos/amex.png" alt="American Express Leadership Academy" />
            <img src="/assets/logos/ted.png" alt="TEDx" />
          </div>

          <h2 className="shelf-heading" style={{ fontSize: "28px", marginBottom: "16px" }}>
            <span className="ink">Quick Links</span>
          </h2>
          <div className="quick-links-row">
            <Link className="quick-pill" to="/portfolio">All 18 Initiatives &#8599;</Link>
            <Link className="quick-pill" to="/about">About &amp; Theory of Change &#8599;</Link>
            <Link className="quick-pill" to="/people">Changemakers &amp; Team &#8599;</Link>
            <Link className="quick-pill" to="/partner">CSR &amp; Institutional Partnerships &#8599;</Link>
            <Link className="quick-pill" to="/support">Support TYCIA &amp; Disclosures &#8599;</Link>
          </div>
        </div>
      </section>

      {/* Apple-Style Reader Modal */}
      <dialog
        ref={dialogRef}
        className="article-modal"
        id="home-reader-modal"
        aria-labelledby="hr-title"
        onCancel={(e) => {
          e.preventDefault();
          setModalContent(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setModalContent(null);
        }}
      >
        {modalContent && (
          <>
            <div className="modal-head">
              <div>
                <div
                  id="hr-meta"
                  style={{ fontSize: "12px", fontWeight: 600, color: "var(--apple-wine)", marginBottom: "4px" }}
                >
                  {modalContent.meta}
                </div>
                <h2 id="hr-title" style={{ fontSize: "24px", margin: 0 }}>
                  {modalContent.title}
                </h2>
              </div>
              <button
                className="modal-close"
                type="button"
                aria-label="Close"
                onClick={() => setModalContent(null)}
              >
                &times;
              </button>
            </div>
            <div className="modal-body" id="hr-body">
              {modalContent.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {modalContent.link && (
                <p style={{ marginTop: "20px" }}>
                  <Link className="link-arrow" to={modalContent.link.to}>
                    {modalContent.link.label} &rsaquo;
                  </Link>
                </p>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
