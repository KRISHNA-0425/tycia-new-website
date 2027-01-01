import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { TYCIA_DATA } from "../data/tyciaData";
import InitiativeCard from "../components/InitiativeCard";
import OscillatoryShelf from "../components/OscillatoryShelf";
import SdgSquareStrip from "../components/SdgSquareStrip";

const PORTFOLIO_SECTIONS = [
  {
    id: "incubation",
    num: "01",
    title: "How we incubate — seven stages",
    description: "Before, during & after: from deep field discovery to durable transition and scale.",
    badge: "3 phases · 7 stages",
  },
  {
    id: "support-menu",
    num: "02",
    title: "Nine-point support menu",
    description: "Practical legal, financial, and strategic capabilities unlocked when leaders take charge.",
    badge: "9 capabilities",
  },
  {
    id: "themes",
    num: "03",
    title: "Three reimagining themes",
    description: "Primary entry points across education & youth, conflict regions, and criminal justice.",
    badge: "3 themes",
  },
  {
    id: "directory",
    num: "04",
    title: "Full portfolio directory",
    description: "Search and filter all 18 initiatives by theme, stage, geography, or TYCIA relationship.",
    badge: "18 initiatives",
  },
  {
    id: "taxonomy",
    num: "05",
    title: "Relationship taxonomy",
    description: "Editorial rules defining how we credit founders, partners, and institutional roles.",
    badge: "7 labels",
  },
];

const THEME_LABELS = {
  conflict: "Regions of Conflict",
  education: "Access to Education",
  youth: "Youth Leadership",
  "criminal-justice": "Criminal Justice",
  legacy: "Legacy & Sister Platforms",
};

function AccordionRow({ section, isFirst, isExpanded, badgeText, onToggle, children }) {
  return (
    <div
      id={section.id}
      className={`${isFirst ? "" : "border-t border-black/8"} py-7 md:py-9 scroll-mt-[84px]`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#810831] focus-visible:ring-offset-4 rounded-lg"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2.5">
            <span className="tnum text-xs font-bold text-[#b64400] shrink-0">
              {section.num}
            </span>
            <h2 className="text-lg md:text-[22px] font-bold text-[#1d1d1f] group-hover:text-[#810831] transition-colors m-0 tracking-tight">
              {section.title}
            </h2>
          </div>
          <p className="text-sm text-[#6e6e73] mt-1 mb-0">{section.description}</p>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <span className="hidden sm:inline-flex items-center text-xs font-semibold text-[#6e6e73] bg-[#f5f5f7] rounded-full px-3 py-1 tnum">
            {badgeText}
          </span>
          <span
            aria-hidden="true"
            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-lg font-medium leading-none select-none transition-colors ${
              isExpanded
                ? "border-[#810831] bg-[#810831] text-white"
                : "border-[#1d1d1f] text-[#1d1d1f] group-hover:border-[#810831] group-hover:bg-[#810831] group-hover:text-white"
            }`}
          >
            {isExpanded ? "−" : "+"}
          </span>
        </div>
      </button>

      {isExpanded && (
        <div className="mt-6 pt-6 border-t border-black/6">
          <div className="sm:hidden text-xs font-semibold text-[#6e6e73] tnum mb-4">
            {badgeText}
          </div>
          {children}
        </div>
      )}
    </div>
  );
}

export default function PortfolioPage() {
  const { themes, initiatives, incubationStages, supportMenu } = TYCIA_DATA;
  const { hash } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [copiedLink, setCopiedLink] = useState(false);

  const fQuery = searchParams.get("q") || "";
  const fTheme = searchParams.get("theme") || "all";
  const fStage = searchParams.get("stage") || "all";
  const fGeo = searchParams.get("geo") || "all";
  const fRel = searchParams.get("rel") || "all";

  const hasFilterParams = Boolean(
    fQuery.trim() || fTheme !== "all" || fStage !== "all" || fGeo !== "all" || fRel !== "all"
  );

  const [expandedSections, setExpandedSections] = useState(() => {
    const initial = {};
    const hashId = hash ? hash.slice(1) : "";
    if (PORTFOLIO_SECTIONS.some((s) => s.id === hashId)) {
      initial[hashId] = true;
    }
    if (hasFilterParams) {
      initial.directory = true;
    }
    return initial;
  });

  useEffect(() => {
    document.title = "Portfolio & Incubation — TYCIA Foundation";
  }, []);

  // Auto-expand target section when navigating via hash links or shared filter URLs
  useEffect(() => {
    const hashId = hash ? hash.slice(1) : "";
    if (PORTFOLIO_SECTIONS.some((s) => s.id === hashId)) {
      setExpandedSections((prev) => (prev[hashId] ? prev : { ...prev, [hashId]: true }));
      window.setTimeout(() => {
        const el = document.getElementById(hashId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      }, 90);
    }
  }, [hash]);

  useEffect(() => {
    if (hasFilterParams) {
      setExpandedSections((prev) => (prev.directory ? prev : { ...prev, directory: true }));
    }
  }, [hasFilterParams]);

  const updateFilter = (key, value, { replace = false } = {}) => {
    const next = new URLSearchParams(searchParams);
    const trimmed = typeof value === "string" ? value : "";
    if (!trimmed || trimmed === "all") {
      next.delete(key);
    } else {
      next.set(key, trimmed);
    }
    setSearchParams(next, { replace });
    setExpandedSections((prev) => (prev.directory ? prev : { ...prev, directory: true }));
  };

  const toggleSection = (id) => {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = PORTFOLIO_SECTIONS.every((s) => Boolean(expandedSections[s.id]));

  const toggleAllSections = () => {
    if (allExpanded) {
      setExpandedSections({});
    } else {
      const next = {};
      PORTFOLIO_SECTIONS.forEach((s) => {
        next[s.id] = true;
      });
      setExpandedSections(next);
    }
  };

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

  const filtered = useMemo(() => {
    const q = fQuery.trim().toLowerCase();
    return initiatives.filter((item) => {
      if (fTheme !== "all" && item.theme !== fTheme) return false;
      if (fStage !== "all" && item.stage.toLowerCase() !== fStage.toLowerCase()) return false;
      if (fGeo !== "all" && item.geography !== fGeo) return false;
      if (fRel !== "all" && item.relationship !== fRel) return false;
      if (q) {
        const haystack = [
          item.name,
          item.leaders,
          item.geography,
          item.themeLabel,
          item.summary,
          item.relationship,
          item.stage,
          item.year,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [initiatives, fQuery, fTheme, fStage, fGeo, fRel]);

  const activeChips = useMemo(() => {
    const chips = [];
    if (fQuery.trim()) {
      chips.push({ key: "q", label: `Search: "${fQuery.trim()}"` });
    }
    if (fTheme !== "all") {
      chips.push({ key: "theme", label: `Theme: ${THEME_LABELS[fTheme] || fTheme}` });
    }
    if (fStage !== "all") {
      chips.push({ key: "stage", label: `Stage: ${fStage}` });
    }
    if (fGeo !== "all") {
      chips.push({ key: "geo", label: `Geography: ${fGeo}` });
    }
    if (fRel !== "all") {
      chips.push({ key: "rel", label: `Relationship: ${fRel}` });
    }
    return chips;
  }, [fQuery, fTheme, fStage, fGeo, fRel]);

  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: false });
  };

  const handleCopyShareLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}#directory`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      window.prompt("Copy this filtered portfolio link:", url);
    }
  };

  const directoryBadge =
    activeChips.length > 0
      ? `${filtered.length} of ${initiatives.length} matching`
      : `${initiatives.length} initiatives`;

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

      {/* All 5 Portfolio Sections as Horizontal + / − Dropdown Rows */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header-stack">
            <h2>
              <span className="accent">Explore our model &amp; portfolio.</span>{" "}
              <span className="muted">
                Click the + on any section to expand details, filters, and initiatives.
              </span>
            </h2>
          </div>

          <div className="mt-6 mb-3 flex items-center justify-end gap-3">
            {activeChips.length > 0 && (
              <span className="rounded-full px-3 py-1 text-xs font-semibold bg-[#fdf2f6] text-[#810831] border border-[#810831]/20 tnum">
                {activeChips.length} active filter{activeChips.length > 1 ? "s" : ""} &middot; {filtered.length} matching
              </span>
            )}
            <button
              type="button"
              onClick={toggleAllSections}
              className="text-xs font-semibold text-[#810831] hover:underline whitespace-nowrap cursor-pointer"
            >
              {allExpanded ? "Collapse all" : "Expand all"}
            </button>
          </div>

          <div className="bg-white rounded-[24px] border border-black/8 px-6 md:px-10 shadow-[0_2px_14px_rgba(0,0,0,0.04)]">
            {/* 01. How We Incubate — Seven Stages */}
            <AccordionRow
              section={PORTFOLIO_SECTIONS[0]}
              isFirst
              isExpanded={Boolean(expandedSections.incubation)}
              badgeText={PORTFOLIO_SECTIONS[0].badge}
              onToggle={() => toggleSection("incubation")}
            >
              <div className="rounded-[18px] bg-[#f5f5f7] p-4 sm:p-6 space-y-6">
                <div className="ngo-phase-grid" style={{ marginBottom: 0 }}>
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
            </AccordionRow>

            {/* 02. Nine-Point Support Menu */}
            <AccordionRow
              section={PORTFOLIO_SECTIONS[1]}
              isExpanded={Boolean(expandedSections["support-menu"])}
              badgeText={PORTFOLIO_SECTIONS[1].badge}
              onToggle={() => toggleSection("support-menu")}
            >
              <div className="rounded-[18px] bg-[#f5f5f7] p-4 sm:p-6">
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
            </AccordionRow>

            {/* 03. Three Reimagining Themes Carousel */}
            <AccordionRow
              section={PORTFOLIO_SECTIONS[2]}
              isExpanded={Boolean(expandedSections.themes)}
              badgeText={PORTFOLIO_SECTIONS[2].badge}
              onToggle={() => toggleSection("themes")}
            >
              <div className="rounded-[18px] bg-[#f5f5f7] py-5 overflow-hidden">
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
              </div>
            </AccordionRow>

            {/* 04. Full Portfolio Directory */}
            <AccordionRow
              section={PORTFOLIO_SECTIONS[3]}
              isExpanded={Boolean(expandedSections.directory)}
              badgeText={directoryBadge}
              onToggle={() => toggleSection("directory")}
            >
              <div className="rounded-[18px] bg-[#f5f5f7] p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="tnum text-sm font-semibold text-[#810831]">
                    Showing {filtered.length} of {initiatives.length} initiatives
                  </div>
                  {activeChips.length > 0 && (
                    <button
                      type="button"
                      onClick={handleCopyShareLink}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold bg-white text-[#1d1d1f] border border-black/12 hover:border-[#810831]/40 hover:text-[#810831] transition-colors cursor-pointer"
                    >
                      {copiedLink ? "Link copied!" : "Copy filtered link"}
                    </button>
                  )}
                </div>

                <div className="bg-white rounded-[18px] p-4 sm:p-5 mb-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-black/6">
                  <label
                    htmlFor="f-search"
                    className="flex items-center gap-2.5 w-full bg-[#f5f5f7] rounded-full border border-black/8 px-4 py-2.5 mb-4 focus-within:bg-white focus-within:border-[#810831] focus-within:ring-2 focus-within:ring-[#810831]/15 transition-colors"
                  >
                    <svg
                      className="w-4 h-4 text-[#6e6e73] shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                      id="f-search"
                      type="search"
                      value={fQuery}
                      onChange={(e) => updateFilter("q", e.target.value, { replace: true })}
                      placeholder="Search by initiative name, proximate leader, or geography..."
                      className="w-full bg-transparent text-sm text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none"
                    />
                    {fQuery && (
                      <button
                        type="button"
                        onClick={() => updateFilter("q", "", { replace: false })}
                        aria-label="Clear search"
                        className="text-sm font-semibold text-[#6e6e73] hover:text-[#1d1d1f] px-1 cursor-pointer"
                      >
                        &times;
                      </button>
                    )}
                  </label>

                  <div
                    className="filter-panel"
                    style={{ marginBottom: 0, padding: 0, boxShadow: "none", background: "transparent" }}
                    role="region"
                    aria-label="Filter portfolio initiatives"
                  >
                    <div className="filter-field">
                      <label htmlFor="f-theme">Theme</label>
                      <select id="f-theme" value={fTheme} onChange={(e) => updateFilter("theme", e.target.value)}>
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
                      <select id="f-stage" value={fStage} onChange={(e) => updateFilter("stage", e.target.value)}>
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
                      <select id="f-geo" value={fGeo} onChange={(e) => updateFilter("geo", e.target.value)}>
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
                      <select id="f-rel" value={fRel} onChange={(e) => updateFilter("rel", e.target.value)}>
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
                    <div className="self-end">
                      <button
                        className="btn btn-outline"
                        type="button"
                        onClick={resetFilters}
                        disabled={activeChips.length === 0}
                        style={activeChips.length === 0 ? { opacity: 0.45, cursor: "not-allowed" } : undefined}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>

                {activeChips.length > 0 && (
                  <div
                    className="flex flex-wrap items-center gap-2 mb-5"
                    role="region"
                    aria-label="Active filters"
                  >
                    {activeChips.map((chip) => (
                      <button
                        key={chip.key}
                        type="button"
                        onClick={() => updateFilter(chip.key, chip.key === "q" ? "" : "all")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf2f6] text-[#810831] border border-[#810831]/20 px-3 py-1 text-xs font-semibold hover:bg-[#810831] hover:text-white transition-colors cursor-pointer"
                        aria-label={`Remove filter ${chip.label}`}
                      >
                        <span>{chip.label}</span>
                        <span aria-hidden="true" className="text-sm leading-none">&times;</span>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="text-xs font-semibold text-[#6e6e73] hover:text-[#810831] underline underline-offset-2 ml-1 cursor-pointer"
                    >
                      Clear all
                    </button>
                  </div>
                )}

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
            </AccordionRow>

            {/* 05. Relationship Taxonomy Legend */}
            <AccordionRow
              section={PORTFOLIO_SECTIONS[4]}
              isExpanded={Boolean(expandedSections.taxonomy)}
              badgeText={PORTFOLIO_SECTIONS[4].badge}
              onToggle={() => toggleSection("taxonomy")}
            >
              <div className="rounded-[18px] bg-[#f5f5f7] p-4 sm:p-6">
                <div className="data-table-wrap" style={{ margin: 0 }}>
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
            </AccordionRow>
          </div>
        </div>
      </section>
    </>
  );
}
