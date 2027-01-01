import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TYCIA_DATA } from "../data/tyciaData";
import { formatDomain } from "../utils/format";
import OscillatoryShelf from "../components/OscillatoryShelf";

gsap.registerPlugin(ScrollTrigger);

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

const IMPACT_KPIS = [
  {
    target: 18,
    suffix: "",
    label: "Initiatives Incubated",
    sub: "Across Conflict Regions, Education, Youth Leadership & Criminal Justice",
  },
  {
    target: 11000,
    suffix: "+",
    label: "Incarcerated Youth Reached",
    sub: "Through Project Second Chance, Unlearn, Kunji & prison reform cohorts",
  },
  {
    target: 8000,
    suffix: "+",
    label: "Border-Village Residents",
    sub: "200+ locally owned enterprises launched in North Kashmir via Project Jazba",
  },
  {
    target: 6000,
    suffix: "+",
    label: "Students in 42 Pathshalas",
    sub: "16+ years of context-first bridge education, STEM & rural smart classrooms",
  },
];

const FOCUS_PILLARS = [
  {
    num: "01",
    themeId: "conflict",
    title: "Regions of Conflict",
    desc: "Border-village enterprise incubation, mental health, and community dignity along North Kashmir's Line of Control.",
  },
  {
    num: "02",
    themeId: "education",
    title: "Education",
    desc: "Bridge schools, girls' STEM mentorship, Korku mother-tongue resources, and Himalayan smart classrooms.",
  },
  {
    num: "03",
    themeId: "youth",
    title: "Youth Leadership",
    desc: "Immersive rural and urban leadership cohorts moving young people from empathy to institutional stewardship.",
  },
  {
    num: "04",
    themeId: "criminal-justice",
    title: "Criminal Justice",
    desc: "Prison schools, legal aid, post-release helplines, gender-transformative workshops, and eco-reform.",
  },
];

const INCUBATION_PHASES = [
  {
    phase: "Phase 01 · Before",
    title: "Deep Field Discovery",
    desc: "Listening inside communities, identifying proximate leaders with lived clarity, and scoping real structural bottlenecks.",
  },
  {
    phase: "Phase 02 · During",
    title: "Capital & Scaffolding",
    desc: "Patient stage-zero funding, legal hosting, financial stewardship, curriculum design, and hands-on operational mentoring.",
  },
  {
    phase: "Phase 03 · After",
    title: "Independent Scale",
    desc: "Graduating durable, locally governed institutions—or embedding proven models into public systems for long-term impact.",
  },
];

const DIFF_DETAILS = {
  protagonists: {
    meta: "TYCIA Incubator Principle",
    title: "Proximate leaders are the protagonists.",
    body: [
      "We invest early in people with lived proximity—former prisoners, border-village youth, Korku educators, and first-generation students.",
      "TYCIA provides legal hosting, seed grants, financial stewardship, and networks so proximate leaders govern what they build.",
    ],
    link: { to: "/about", label: "Read our Theory of Change" },
  },
  capital: {
    meta: "Mobilised Since 2010",
    title: "USD $5M+ deployed across India.",
    body: [
      "Since 2010, TYCIA has deployed over USD $5M across philanthropy, fellowships, CSR partnerships, and earned revenue.",
      "Patient funding flows to stage-zero ideas and long-term institution building.",
    ],
    link: { to: "/partner", label: "Explore institutional partnerships" },
  },
  team: {
    meta: "Institutional Capacity",
    title: "56 full-time staff & 100+ grassroots practitioners.",
    body: [
      "Across Delhi, North India prison hubs, MP rural schools, and North Kashmir, TYCIA operates through grounded practitioners—including alumni leading core functions.",
    ],
    link: { to: "/people", label: "Meet the Changemakers & Team" },
  },
  prison: {
    meta: "Reimagining Criminal Justice",
    title: "11,500+ incarcerated & released lives reached.",
    body: [
      "Co-created in 2017 with Delhi Prisons, the Second Chance ecosystem spans Second Chance Fellowship, Project Unlearn, Kunji, Better Life Prison School, Rihai, ALT, and Eco Reform.",
    ],
    link: { to: "/theme?theme=criminal-justice", label: "Explore Reimagining Criminal Justice" },
  },
  pathshala: {
    meta: "Reimagining Education",
    title: "6,000+ students & 42 replication sites.",
    body: [
      "Founded in Dwarka in 2010, Pathshala pioneered bridge education—inspiring 42 replication sites and nurturing alumni like Ankit, now TYCIA’s Finance Head.",
    ],
    link: { to: "/initiative?id=pathshala", label: "View Pathshala profile" },
  },
  kashmir: {
    meta: "Reimagining Regions of Conflict",
    title: "200+ enterprises across Kupwara & border villages.",
    body: [
      "Project Jazba builds local enterprises, cafes, and community dignity along North Kashmir’s border—reaching 8,000+ residents since 2021.",
    ],
    link: { to: "/initiative?id=project-jazba", label: "View Project Jazba profile" },
  },
};

const STORY_META = {
  "decentralising-philanthropy": { img: "/assets/img/fundable-cover.webp", bg: "#ffffff" },
  "climate-extreme-poverty": { img: "/assets/img/social-farm-cover.webp", bg: "#fbf2d5" },
  "embracing-longevity-revolution": { img: "/assets/img/story-hero.webp", bg: "#fceef3" },
  "noor-ayesha-story": { img: "/assets/img/unnati-1.webp", bg: "#eaf4ff" },
  "disha-story": { img: "/assets/img/digital-mount-1.jpg", bg: "#fceef3" },
  "social-farm-learning": { img: "/assets/img/korku-1.webp", bg: "#e2f5ea" },
  "tedx-talks": { img: "/assets/img/youth-1.webp", bg: "#ffffff" },
};

const RECOGNITION_LOGOS = [
  {
    src: "/assets/logos/obama.webp",
    alt: "Obama Foundation Scholars",
    href: "https://www.obama.org/programs/obama-foundation-scholars/",
  },
  {
    src: "/assets/logos/ashoka.png",
    alt: "Ashoka Fellow",
    href: "https://www.ashoka.org/",
  },
  {
    src: "/assets/logos/salzburg.png",
    alt: "Salzburg Global Seminar",
    href: "https://www.salzburgglobal.org/",
  },
  {
    src: "/assets/logos/swedish-institute.webp",
    alt: "Swedish Institute",
    href: "https://si.se/en/",
  },
  {
    src: "/assets/logos/aif.png",
    alt: "American India Foundation",
    href: "https://aif.org/",
  },
  {
    src: "/assets/logos/amex.png",
    alt: "American Express Leadership Academy",
    href: "https://www.americanexpress.com/",
  },
  {
    src: "/assets/logos/ted.png",
    alt: "TEDx",
    href: "https://www.ted.com/",
  },
];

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
  const { initiatives, incubationStages, insights, themes } = TYCIA_DATA;
  const shelfItems = SHELF_ORDER.map((id) => initiatives.find((i) => i.id === id)).filter(Boolean);

  const [activeSeg, setActiveSeg] = useState(0);
  const [modalContent, setModalContent] = useState(null);
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = "TYCIA Foundation — Backing People Who Build Solutions";
  }, []);

  useEffect(() => {
    if (!modalContent) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalContent(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalContent]);

  // Hero choreography, photo scroll parallax & KPI count-up animations
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Staggered hero entrance
      gsap.fromTo(
        root.querySelectorAll(".hero-stagger"),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      // 2. Smooth scroll parallax on hero photo
      const heroImg = root.querySelector(".ngo-hero-photo img");
      if (heroImg) {
        gsap.fromTo(
          heroImg,
          { scale: 1.08, yPercent: -5 },
          {
            scale: 1.08,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".ngo-hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      // 3. Subtle floating proof card lift on scroll
      const floatCard = root.querySelector(".ngo-hero-float-card");
      if (floatCard) {
        gsap.fromTo(
          floatCard,
          { y: 12 },
          {
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: ".ngo-hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      // 4. Animated KPI count-up on scroll into view
      const counters = root.querySelectorAll("[data-count-target]");
      counters.forEach((el) => {
        const target = Number(el.getAttribute("data-count-target") || 0);
        const suffix = el.getAttribute("data-count-suffix") || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val).toLocaleString("en-IN")}${suffix}`;
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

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
    <div ref={pageRef}>
      {/* BAND 1: EDITORIAL NGO ACCELERATOR HERO (Atma + Villgro + FFWD) */}
      <section className="ngo-hero">
        <div className="container">
          <div className="ngo-hero-grid">
            <div>
              <span className="ngo-eyebrow ngo-mono-label hero-stagger">
                Social Enterprise &amp; Leadership Incubator &middot; Est. 2010
              </span>
              <h1 className="ngo-hero-title hero-stagger">
                Turning <em>lived experience</em> into lasting institutions.
              </h1>
              <p className="ngo-hero-lead hero-stagger">
                TYCIA Foundation backs proximate leaders across conflict regions, education, youth
                leadership, and criminal justice with patient capital, incubation, and systems
                support.
              </p>
              <div className="ngo-hero-actions hero-stagger">
                <Link className="ngo-btn-primary" to="/portfolio">
                  Explore 18 Initiatives &rarr;
                </Link>
                <Link className="ngo-btn-secondary" to="/partner">
                  Partner With TYCIA &#8599;
                </Link>
              </div>
            </div>

            <div className="ngo-hero-visual hero-stagger">
              <div className="ngo-hero-photo">
                <img
                  src="/assets/img/jazba-cover.webp"
                  alt="Proximate leaders and community entrepreneurs backed by TYCIA"
                  width="640"
                  height="480"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              <div className="ngo-hero-float-card" aria-label="Key impact highlights">
                <div className="ngo-hero-float-stat">
                  <strong>15+ Yrs</strong>
                  <span>Field Immersion</span>
                </div>
                <div className="ngo-hero-float-divider" />
                <div className="ngo-hero-float-stat">
                  <strong>18</strong>
                  <span>Initiatives</span>
                </div>
                <div className="ngo-hero-float-divider" />
                <div className="ngo-hero-float-stat">
                  <strong>11,000+</strong>
                  <span>Youth Reached</span>
                </div>
              </div>
            </div>
          </div>

          <nav className="category-rail hero-stagger" aria-label="Explore by category" style={{ marginTop: "48px" }}>
            <Link className="cat-tile" to="/theme?theme=conflict">
              <div className="cat-thumb">
                <img src="/assets/img/jazba-cover.webp" alt="Regions of Conflict" width="120" height="78" decoding="async" />
              </div>
              <span className="cat-label">Conflict Regions</span>
            </Link>
            <Link className="cat-tile" to="/theme?theme=education">
              <div className="cat-thumb">
                <img src="/assets/img/livelihood-1.webp" alt="Education" width="120" height="78" decoding="async" />
              </div>
              <span className="cat-label">Education</span>
            </Link>
            <Link className="cat-tile" to="/theme?theme=youth">
              <div className="cat-thumb">
                <img src="/assets/img/youth-1.webp" alt="Youth Leadership" width="120" height="78" decoding="async" />
              </div>
              <span className="cat-label">Youth Leadership</span>
            </Link>
            <Link className="cat-tile" to="/theme?theme=criminal-justice">
              <div className="cat-thumb">
                <img src="/assets/img/second-chance-cover.webp" alt="Criminal Justice" width="120" height="78" decoding="async" />
              </div>
              <span className="cat-label">Criminal Justice</span>
            </Link>
            <Link className="cat-tile" to="/portfolio#incubation">
              <div className="cat-thumb">
                <img src="/assets/img/pagdandi-1.webp" alt="How We Incubate" width="120" height="78" decoding="async" />
              </div>
              <span className="cat-label">Incubation</span>
            </Link>
            <Link className="cat-tile" to="/people">
              <div className="cat-thumb">
                <img src="/assets/img/mohit-team.webp" alt="People" width="120" height="78" decoding="async" style={{ objectPosition: "center 18%" }} />
              </div>
              <span className="cat-label">People</span>
            </Link>
            <Link className="cat-tile" to="/insights">
              <div className="cat-thumb">
                <img src="/assets/img/unnati-1.webp" alt="Insights and Stories" width="120" height="78" decoding="async" />
              </div>
              <span className="cat-label">Insights</span>
            </Link>
            <Link className="cat-tile" to="/support">
              <div className="cat-thumb">
                <img src="/assets/img/fundable-cover.webp" alt="Support TYCIA" width="120" height="78" decoding="async" />
              </div>
              <span className="cat-label">Support TYCIA</span>
            </Link>
          </nav>
        </div>

        <svg className="ngo-hero-curve" viewBox="0 0 1440 36" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,0 C360,36 1080,36 1440,0 L1440,36 L0,36 Z" fill="#ffffff" />
        </svg>
      </section>

      {/* BAND 2: ANIMATED VERIFIED FIELD IMPACT KPIs */}
      <section className="ngo-band-white" aria-label="Verified field impact">
        <div className="container">
          <div className="ngo-impact-header">
            <div>
              <span className="ngo-eyebrow ngo-mono-label">Verified Field Impact &middot; Since 2010</span>
              <h2 className="shelf-heading" style={{ marginBottom: 0 }}>
                Proof before pitch.{" "}
                <span className="muted">Measurable outcomes led by proximate founders.</span>
              </h2>
            </div>
            <Link className="link-arrow" to="/portfolio">
              Explore all 18 initiatives &rsaquo;
            </Link>
          </div>

          <div className="ngo-kpi-grid">
            {IMPACT_KPIS.map((kpi) => (
              <div key={kpi.label} className="ngo-kpi-card">
                <div
                  className="ngo-kpi-value"
                  data-count-target={kpi.target}
                  data-count-suffix={kpi.suffix}
                >
                  {kpi.target.toLocaleString("en-IN")}
                  {kpi.suffix}
                </div>
                <div className="ngo-kpi-label">{kpi.label}</div>
                <div className="ngo-kpi-sub">{kpi.sub}</div>
              </div>
            ))}
          </div>

          <div className="ngo-trust-strip" aria-label="Institutional compliance and recognition">
            <span className="ngo-trust-pill">&#10003; Registered 2011</span>
            <span className="ngo-trust-pill">&#10003; 12A &amp; 80G Compliant</span>
            <span className="ngo-trust-pill">&#10003; FCRA &amp; CSR-1 Eligible</span>
            <span className="ngo-trust-pill">&#10003; Ashoka, Obama, Swedish &amp; AIF Fellows</span>
          </div>
        </div>
      </section>

      {/* BAND 3: FLAGSHIP PORTFOLIO SHELF */}
      <section className="ngo-band-cream shelf-section" aria-labelledby="shelf-latest-heading">
        <div className="container">
          <span className="ngo-eyebrow ngo-mono-label">Active Ecosystem &middot; 18 Initiatives</span>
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
                  <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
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

      {/* BAND 4: FULL-BLEED DARK FOCUS PILLARS (Atma Contrast Band + Villgro 4-Card Row) */}
      <section className="ngo-band-dark" aria-labelledby="focus-pillars-heading">
        <div className="container">
          <span className="ngo-eyebrow ngo-mono-label">Our Focus Areas &middot; Four Themes</span>
          <h2 className="shelf-heading" id="focus-pillars-heading" style={{ marginBottom: 0 }}>
            Where we work.{" "}
            <span className="muted">Structural challenges demanding proximate leadership.</span>
          </h2>

          <div className="ngo-pillar-grid">
            {FOCUS_PILLARS.map((pillar) => (
              <Link
                key={pillar.themeId}
                to={`/theme?theme=${pillar.themeId}`}
                className="ngo-pillar-card"
              >
                <div>
                  <span className="ngo-pillar-num">THEME {pillar.num}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </div>
                <span className="ngo-pillar-link">Explore theme &rarr;</span>
              </Link>
            ))}
          </div>
        </div>

        <svg className="ngo-section-curve ngo-section-curve--bottom" viewBox="0 0 1440 36" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,0 C480,36 960,36 1440,0 L1440,36 L0,36 Z" fill="#ffffff" />
        </svg>
      </section>

      {/* BAND 5: HOW WE INCUBATE — BEFORE / DURING / AFTER + 7-STAGE SHOWCASE */}
      <section className="ngo-band-white" aria-labelledby="apple-inc-heading">
        <div className="container">
          <span className="ngo-eyebrow ngo-mono-label">Incubation Architecture &middot; 7 Stages</span>
          <h2 className="shelf-heading" id="apple-inc-heading">
            How we incubate.{" "}
            <span className="muted">From a restless local spark to an independent movement.</span>
          </h2>

          <div className="ngo-phase-grid">
            {INCUBATION_PHASES.map((p) => (
              <article key={p.phase} className="ngo-phase-card">
                <span className="ngo-mono-label" style={{ color: "var(--apple-muted)" }}>
                  {p.phase}
                </span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </article>
            ))}
          </div>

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
            <div className="apple-seg-panel ngo-stage-animate" key={activeSeg} role="tabpanel">
              <div>
                <div className="ngo-mono-label" style={{ color: "var(--apple-orange)", marginBottom: "6px" }}>
                  Stage {activeStage.num} of 07
                </div>
                <h3 style={{ fontFamily: "var(--font-editorial)", fontSize: "28px", fontWeight: 500, margin: "0 0 10px", letterSpacing: "-0.02em", color: "var(--apple-ink)" }}>
                  {activeStage.title} &mdash; {activeStage.subtitle}
                </h3>
                <p style={{ fontSize: "16px", color: "var(--apple-muted)", margin: "0 0 18px" }}>
                  {activeStage.what}
                </p>
                <Link className="link-arrow" to="/portfolio#incubation">
                  See full 9-point support menu &rsaquo;
                </Link>
              </div>
              <div className="apple-seg-note">
                <div className="ngo-mono-label" style={{ color: "var(--apple-muted)", marginBottom: "6px" }}>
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

      {/* BAND 6: VOICES FROM THE FRONTLINES (Soft Sage Atma + Villgro Proof Band) */}
      <section className="ngo-voices-section" aria-label="Voices from the frontlines">
        <div className="container">
          <span className="ngo-eyebrow ngo-mono-label">Proximate Leadership &middot; Voices from the Field</span>
          <h2 className="shelf-heading" style={{ marginBottom: 0 }}>
            Why communities lead.{" "}
            <span className="muted">Perspectives from the initiatives we back.</span>
          </h2>

          <div className="ngo-voices-grid">
            {themes
              .filter((t) => t.leaderQuote)
              .slice(0, 3)
              .map((t) => (
                <article key={t.id} className="ngo-voice-card">
                  <blockquote className="ngo-voice-quote">
                    &ldquo;{t.leaderQuote.quote}&rdquo;
                  </blockquote>
                  <div className="ngo-voice-meta">
                    <strong>{t.leaderQuote.author}</strong>
                    <span>{t.title}</span>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* BAND 7: THE TYCIA DIFFERENCE */}
      <section className="ngo-band-white shelf-section" aria-labelledby="shelf-diff-heading">
        <div className="container">
          <span className="ngo-eyebrow ngo-mono-label">Operating Model</span>
          <h2 className="shelf-heading" id="shelf-diff-heading">
            The TYCIA difference.{" "}
            <span className="muted">
              We don&rsquo;t parachute answers in — we back the builders already there.
            </span>
          </h2>
        </div>

        <OscillatoryShelf modalOpen={Boolean(modalContent)} defaultStride={333}>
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
              <img src="/assets/img/korku-1.webp" alt="Grassroots field collaboration" loading="lazy" decoding="async" />
            </div>
            <span className="apple-card-circle" aria-hidden="true">
              {ARROW_SVG}
            </span>
          </Link>

          <div className="diff-stack-col">
            <button className="diff-mini-card tone-cream" type="button" onClick={() => openDiffModal("protagonists")}>
              <div className="diff-mini-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="5" />
                  <path d="M20 21a8 8 0 0 0-16 0" />
                </svg>
              </div>
              <h3>Proximate leaders step forward; TYCIA holds the institutional scaffolding.</h3>
              <span className="diff-mini-plus" aria-hidden="true">+</span>
            </button>

            <button className="diff-mini-card tone-sky" type="button" onClick={() => openDiffModal("capital")}>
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

          <div className="diff-stack-col">
            <button className="diff-mini-card tone-lilac" type="button" onClick={() => openDiffModal("team")}>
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

            <button className="diff-mini-card tone-mint" type="button" onClick={() => openDiffModal("prison")}>
              <div className="diff-mini-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3>11,500+ incarcerated &amp; released lives reclaiming dignity across North India.</h3>
              <span className="diff-mini-plus" aria-hidden="true">+</span>
            </button>
          </div>

          <div className="diff-stack-col">
            <button className="diff-mini-card tone-plum" type="button" onClick={() => openDiffModal("pathshala")}>
              <div className="diff-mini-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <h3>6,000+ first-gen children entering classrooms through 42 bridge sites.</h3>
              <span className="diff-mini-plus" aria-hidden="true">+</span>
            </button>

            <button className="diff-mini-card tone-peach" type="button" onClick={() => openDiffModal("kashmir")}>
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

      {/* BAND 8: STORIES & LEARNING */}
      <section className="ngo-band-cream shelf-section" aria-labelledby="shelf-stories-heading">
        <div className="container">
          <span className="ngo-eyebrow ngo-mono-label">Field Dispatches &amp; Media</span>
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
              <img src="/assets/img/story-hero.webp" alt="Pathshala founders and learners" loading="lazy" decoding="async" style={{ objectPosition: "center 35%" }} />
            </div>
            <span className="apple-card-circle" aria-hidden="true">
              {ARROW_SVG}
            </span>
          </Link>

          {insights.map((post) => {
            const cfg = STORY_META[post.id] || { img: "/assets/img/story-hero.webp", bg: "#ffffff" };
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
                  <img src={cfg.img} alt={post.title} loading="lazy" decoding="async" />
                </div>
                <span className="apple-card-circle" aria-hidden="true">
                  {PLUS_SVG}
                </span>
              </a>
            );
          })}
        </OscillatoryShelf>
      </section>

      {/* BAND 9: GLOBAL RECOGNITION LOGO GRID (FFWD Pattern) & DUAL AUDIENCE CTAS */}
      <section className="ngo-band-white">
        <div className="container">
          <span className="ngo-eyebrow ngo-mono-label">Ecosystem Credibility</span>
          <h2 className="shelf-heading" style={{ marginBottom: 0 }}>
            Global recognition.{" "}
            <span className="muted">Fellowships backing the courage of our changemakers.</span>
          </h2>

          <div className="ngo-logo-grid" aria-label="Recognition and fellowship institutions">
            {RECOGNITION_LOGOS.map((logo) => (
              <a
                key={logo.alt}
                className="ngo-logo-tile"
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${logo.alt}`}
                title={logo.alt}
              >
                <img src={logo.src} alt={logo.alt} loading="lazy" decoding="async" />
              </a>
            ))}
          </div>

          <div className="ngo-dual-cta-grid">
            <div className="ngo-cta-panel ngo-cta-panel--partner">
              <div>
                <span className="ngo-mono-label" style={{ color: "var(--apple-wine)" }}>
                  For Funders &amp; CSR Partners
                </span>
                <h3>Co-invest in proximate leadership.</h3>
                <p>
                  Partner with TYCIA on multi-year thematic funding, government pilots, research,
                  or institutional capacity building across India.
                </p>
              </div>
              <div>
                <Link className="ngo-btn-primary" to="/partner">
                  Partner With TYCIA &rarr;
                </Link>
              </div>
            </div>

            <div className="ngo-cta-panel ngo-cta-panel--careers">
              <div>
                <span className="ngo-mono-label" style={{ color: "var(--ngo-emerald)" }}>
                  For Builders &amp; Practitioners
                </span>
                <h3>Join our team on the ground.</h3>
                <p>
                  Explore full-time, remote, hybrid, internship, and advisory roles across Delhi
                  NCR, Kashmir, Madhya Pradesh, and beyond.
                </p>
              </div>
              <div>
                <Link
                  className="ngo-btn-primary"
                  to="/careers"
                  style={{ background: "#14532d", borderColor: "#14532d" }}
                >
                  View Open Roles &rarr;
                </Link>
              </div>
            </div>
          </div>

          <div className="quick-links-row" style={{ marginTop: "40px" }}>
            <Link className="quick-pill" to="/portfolio">All 18 Initiatives &#8599;</Link>
            <Link className="quick-pill" to="/about">About &amp; Theory of Change &#8599;</Link>
            <Link className="quick-pill" to="/people">People &amp; Team &#8599;</Link>
            <Link className="quick-pill" to="/insights">Insights &amp; Media &#8599;</Link>
            <Link className="quick-pill" to="/support">Support &amp; Disclosures &#8599;</Link>
          </div>
        </div>
      </section>

      {/* Clean Centered Reader Modal */}
      {modalContent && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hr-title"
          onClick={() => setModalContent(null)}
        >
          <div
            className="bg-white rounded-[24px] max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-black/8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-black/8">
              <div>
                <div className="ngo-mono-label" style={{ color: "var(--apple-wine)", marginBottom: "6px" }}>
                  {modalContent.meta}
                </div>
                <h2 id="hr-title" style={{ fontFamily: "var(--font-editorial)", fontSize: "26px", fontWeight: 500, margin: 0, color: "var(--apple-ink)" }}>
                  {modalContent.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setModalContent(null)}
                className="w-9 h-9 rounded-full bg-[#f5f5f7] hover:bg-black/10 flex items-center justify-center text-lg text-[#1d1d1f] shrink-0 cursor-pointer"
              >
                &times;
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4 text-[15px] text-[#424245] leading-relaxed">
              {modalContent.body.map((p, idx) => (
                <p key={idx} className="m-0">
                  {p}
                </p>
              ))}
              {modalContent.link && (
                <div className="pt-2">
                  <Link className="link-arrow" to={modalContent.link.to}>
                    {modalContent.link.label} &rsaquo;
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
