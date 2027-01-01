import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { TYCIA_DATA } from "../data/tyciaData";

const IMG_MAP = {
  "decentralising-philanthropy": "/assets/img/fundable-cover.webp",
  "climate-extreme-poverty": "/assets/img/social-farm-cover.webp",
  "embracing-longevity-revolution": "/assets/img/story-hero.webp",
  "noor-ayesha-story": "/assets/img/unnati-1.webp",
  "disha-story": "/assets/img/digital-mount-1.jpg",
  "social-farm-learning": "/assets/img/korku-1.webp",
  "tedx-talks": "/assets/img/youth-1.webp",
};

const RELATED_PORTFOLIO_MAP = {
  "decentralising-philanthropy": {
    to: "/initiative?id=fundable",
    label: "Explore Fundable Inc. →",
  },
  "climate-extreme-poverty": {
    to: "/initiative?id=social-farm",
    label: "Explore Social Farm →",
  },
  "embracing-longevity-revolution": {
    to: "/portfolio#directory",
    label: "Explore Portfolio Directory →",
  },
  "noor-ayesha-story": {
    to: "/initiative?id=wings-for-her",
    label: "Explore Wings for HER →",
  },
  "disha-story": {
    to: "/initiative?id=apv",
    label: "Explore APV / Digital Mountains →",
  },
  "social-farm-learning": {
    to: "/initiative?id=social-farm",
    label: "Explore Social Farm →",
  },
  "tedx-talks": {
    to: "/initiative?id=second-chance",
    label: "Explore Project Second Chance →",
  },
};

const FILTER_TYPES = [
  "all",
  "Essays & Publications",
  "Leader Stories",
  "Case Studies",
  "Media & Talks",
];

const COVERAGE_SECTIONS = [
  {
    name: "Criminal Justice",
    description: "Prison reform, legal aid, mental health, rehabilitation & lived-experience fellows.",
  },
  {
    name: "Project Jazba & Kashmir",
    description: "Border-village youth and women entrepreneurs across North Kashmir's Line of Control.",
  },
  {
    name: "Education & Youth",
    description: "Alternative classrooms, tribal learning, leadership yatras & institutional case studies.",
  },
  {
    name: "Livelihoods & Leadership",
    description: "Social entrepreneurship spotlights, community relief, COVID response & founder journeys.",
  },
];

function getResourceLabel(url, fallback) {
  if (!url) return fallback;
  const lower = url.toLowerCase();
  if (lower.includes("youtube.com") || lower.includes("youtu.be")) return "Watch on YouTube";
  if (lower.includes(".pdf")) return "Open PDF";
  if (lower.includes("workwisepod.com")) return "Listen to episode";
  if (lower.includes("projectjazba.com/resources")) return "Browse media";
  if (lower.includes("indiaprisonvoices.com")) return "Explore exhibition";
  if (lower.includes("teapawt.org")) return "View event feature";
  return fallback;
}

function SearchIcon() {
  return (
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
  );
}

function ExternalResourceCard({ item, variant }) {
  const isMedia = variant === "media";
  const cta = getResourceLabel(item.url, isMedia ? "Read article" : "Open link");
  const primaryMeta = isMedia ? item.publication : item.leader;
  const secondaryMeta = isMedia ? item.initiative : item.platform;

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group rounded-[16px] border border-black/8 p-5 flex items-start gap-4 no-underline text-inherit transition-all duration-200 hover:-translate-y-0.5 hover:border-[#810831]/35 hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#810831] focus-visible:ring-offset-2 ${
        isMedia ? "bg-[#f9f9fb] hover:bg-white" : "bg-[#fdf8f5] hover:bg-white"
      }`}
    >
      <span
        className={`tnum text-xs font-bold rounded-full w-8 h-8 flex items-center justify-center shrink-0 transition-colors ${
          isMedia
            ? "text-[#b64400] bg-white border border-black/8 group-hover:bg-[#810831] group-hover:text-white group-hover:border-[#810831]"
            : "text-white bg-[#810831]"
        }`}
      >
        {String(item.no).padStart(2, "0")}
      </span>
      <div className="min-w-0 flex-1 flex flex-col justify-between gap-2.5 h-full">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h4 className="text-[15px] font-bold text-[#1d1d1f] group-hover:text-[#810831] transition-colors leading-snug mb-1.5 m-0">
              {item.title}
            </h4>
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-full bg-white group-hover:bg-[#fdf2f6] text-[#6e6e73] group-hover:text-[#810831] flex items-center justify-center text-sm font-semibold shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              &#8599;
            </span>
          </div>
          <div className="text-xs text-[#6e6e73] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className={`font-semibold ${isMedia ? "text-[#810831]" : "text-[#1d1d1f]"}`}>
              {primaryMeta}
            </span>
            <span>&middot;</span>
            <span>{secondaryMeta}</span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/6">
          <span className="text-[11px] font-medium text-[#6e6e73]">
            {isMedia ? "Article & Press" : "Podcast / Video / Talk"}
          </span>
          <span className="text-xs font-semibold text-[#810831] group-hover:underline">
            {cta} &#8599;
          </span>
        </div>
      </div>
    </a>
  );
}

export default function InsightsPage() {
  const { insights, insightsMedia = [], insightsPodcasts = [] } = TYCIA_DATA;
  const { hash } = useLocation();
  const [activeType, setActiveType] = useState("all");
  const [activePostId, setActivePostId] = useState(null);
  const [coverageQuery, setCoverageQuery] = useState("");
  const [expandedTopics, setExpandedTopics] = useState({});

  const groupedSections = useMemo(() => {
    const q = coverageQuery.trim().toLowerCase();
    return COVERAGE_SECTIONS.map((sec) => {
      const media = insightsMedia.filter((item) => {
        if (item.topic !== sec.name) return false;
        if (!q) return true;
        return [item.title, item.publication, item.initiative, item.topic]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(q));
      });
      const podcasts = insightsPodcasts.filter((item) => {
        if (item.topic !== sec.name) return false;
        if (!q) return true;
        return [item.title, item.leader, item.platform, item.topic]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(q));
      });
      return {
        ...sec,
        media,
        podcasts,
        total: media.length + podcasts.length,
      };
    });
  }, [insightsMedia, insightsPodcasts, coverageQuery]);

  const totalMatches = useMemo(
    () => groupedSections.reduce((sum, s) => sum + s.total, 0),
    [groupedSections]
  );
  const totalItems = insightsMedia.length + insightsPodcasts.length;
  const isSearching = coverageQuery.trim().length > 0;
  const allExpanded = COVERAGE_SECTIONS.every((s) => Boolean(expandedTopics[s.name]));

  const toggleTopic = (name) => {
    setExpandedTopics((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const toggleAllTopics = () => {
    if (allExpanded) {
      setExpandedTopics({});
    } else {
      const next = {};
      COVERAGE_SECTIONS.forEach((s) => {
        next[s.name] = true;
      });
      setExpandedTopics(next);
    }
  };

  useEffect(() => {
    document.title = "Insights & Stories — TYCIA Foundation";
  }, []);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      if (insights.some((p) => p.id === targetId)) {
        setActivePostId(targetId);
      }
    }
  }, [hash, insights]);

  useEffect(() => {
    if (!activePostId) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActivePostId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePostId]);

  const list = activeType === "all" ? insights : insights.filter((p) => p.type === activeType);
  const activePost = activePostId ? insights.find((p) => p.id === activePostId) : null;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Insights &amp; Stories</span>
          </div>
          <h1>
            <span className="accent">Stories and learning.</span>{" "}
            <span className="muted">Dispatches from classrooms, prison yards, and border cafes.</span>
          </h1>
          <p className="lead">
            Field voices, honest learnings from what broke and what scaled, essays, media coverage,
            and public conversations on backing proximate leaders.
          </p>
          <div className="btn-group" style={{ marginTop: "1.4rem" }}>
            {FILTER_TYPES.map((type) => (
              <button
                key={type}
                className={`btn ${activeType === type ? "btn-primary" : "btn-outline"}`}
                type="button"
                onClick={() => setActiveType(type)}
              >
                {type === "all" ? "All" : type}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cards-grid">
            {list.map((post) => (
              <article key={post.id} className="init-card" id={post.id}>
                <div className="init-thumb">
                  <img
                    src={IMG_MAP[post.id] || "/assets/img/story-hero.webp"}
                    alt={post.title}
                    loading="lazy"
                  />
                </div>
                <div className="init-body">
                  <div className="tag-row">
                    <span className="badge badge-rel">{post.type}</span>
                    <span className="badge badge-geo">{post.geography}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p className="init-desc">{post.summary}</p>
                  <div className="init-meta">
                    <div>
                      <strong>{post.author}</strong> &middot; {post.date}
                    </div>
                    <div>Topic: {post.tag}</div>
                  </div>
                </div>
                <div className="init-actions">
                  <button
                    className="btn btn-outline"
                    type="button"
                    style={{ padding: "0.42rem 0.85rem", fontSize: "0.84rem" }}
                    onClick={() => setActivePostId(post.id)}
                  >
                    Read full text
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Media Coverage, Podcasts & Talks — 4 Expandable Topic Sections (Careers-style accordion) */}
      {(insightsMedia.length > 0 || insightsPodcasts.length > 0) && (
        <section className="section section-soft" id="media-coverage">
          <div className="container">
            <div className="section-header-stack">
              <h2>
                <span className="accent">Press, media &amp; talks.</span>{" "}
                <span className="muted">
                  Click the + on any topic to explore all articles, podcasts, and videos.
                </span>
              </h2>
            </div>

            {/* Search & Expand Controls */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label
                htmlFor="coverage-search"
                className="flex items-center gap-2.5 w-full sm:max-w-md bg-white rounded-full border border-black/12 px-4 py-2.5 focus-within:border-[#810831] focus-within:ring-2 focus-within:ring-[#810831]/15 transition-colors"
              >
                <SearchIcon />
                <input
                  id="coverage-search"
                  type="search"
                  value={coverageQuery}
                  onChange={(e) => setCoverageQuery(e.target.value)}
                  placeholder="Search articles, publications, speakers, or talks..."
                  className="w-full bg-transparent text-sm text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none"
                />
                {coverageQuery && (
                  <button
                    type="button"
                    onClick={() => setCoverageQuery("")}
                    aria-label="Clear search"
                    className="text-sm font-semibold text-[#6e6e73] hover:text-[#1d1d1f] px-1 cursor-pointer"
                  >
                    &times;
                  </button>
                )}
              </label>

              <div className="flex items-center gap-4 text-xs font-medium text-[#6e6e73] shrink-0">
                <span className="tnum">
                  Showing <strong className="text-[#1d1d1f]">{totalMatches}</strong> of {totalItems} features
                </span>
                {!isSearching && (
                  <button
                    type="button"
                    onClick={toggleAllTopics}
                    className="text-[#810831] hover:underline font-semibold cursor-pointer"
                  >
                    {allExpanded ? "Collapse all" : "Expand all"}
                  </button>
                )}
              </div>
            </div>

            {/* 4 Horizontal Expandable Dropdown Sections */}
            {totalMatches === 0 ? (
              <div className="mt-6 bg-white rounded-[20px] border border-black/8 p-10 text-center">
                <p className="text-sm font-medium text-[#1d1d1f] mb-1">
                  No articles or talks match &ldquo;{coverageQuery.trim()}&rdquo;
                </p>
                <p className="text-xs text-[#6e6e73] mb-4">
                  Try a different keyword such as &ldquo;Kashmir&rdquo;, &ldquo;Tihar&rdquo;, &ldquo;TEDx&rdquo;, or &ldquo;Mohit&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setCoverageQuery("")}
                  className="btn btn-outline"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <div className="mt-6 bg-white rounded-[24px] border border-black/8 px-6 md:px-10 shadow-[0_2px_14px_rgba(0,0,0,0.04)]">
                {groupedSections.map((sec, idx) => {
                  if (isSearching && sec.total === 0) return null;
                  const isExpanded = isSearching ? sec.total > 0 : Boolean(expandedTopics[sec.name]);
                  const summaryParts = [];
                  if (sec.media.length > 0) {
                    summaryParts.push(`${sec.media.length} article${sec.media.length === 1 ? "" : "s"}`);
                  }
                  if (sec.podcasts.length > 0) {
                    summaryParts.push(`${sec.podcasts.length} talk${sec.podcasts.length === 1 ? "" : "s"} & podcast${sec.podcasts.length === 1 ? "" : "s"}`);
                  }

                  return (
                    <div
                      key={sec.name}
                      className={`${idx === 0 ? "" : "border-t border-black/8"} py-7 md:py-9`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleTopic(sec.name)}
                        aria-expanded={isExpanded}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#810831] focus-visible:ring-offset-4 rounded-lg"
                      >
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg md:text-[22px] font-bold text-[#1d1d1f] group-hover:text-[#810831] transition-colors m-0">
                            {sec.name}
                          </h3>
                          <p className="text-sm text-[#6e6e73] mt-1 mb-0">
                            {sec.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-5 shrink-0">
                          <span className="hidden sm:inline-flex items-center text-xs font-semibold text-[#6e6e73] bg-[#f5f5f7] rounded-full px-3 py-1 tnum">
                            {summaryParts.join(" · ")}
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
                        <div className="mt-6 pt-6 border-t border-black/6 space-y-6">
                          <div className="sm:hidden text-xs font-semibold text-[#6e6e73] tnum">
                            {summaryParts.join(" · ")}
                          </div>

                          {sec.media.length > 0 && (
                            <div>
                              <div className="flex items-center justify-between mb-3">
                                <span className="ngo-mono-label text-[#b64400]">
                                  Articles &amp; Media Coverage ({sec.media.length})
                                </span>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {sec.media.map((item) => (
                                  <ExternalResourceCard
                                    key={`media-${item.no}`}
                                    item={item}
                                    variant="media"
                                  />
                                ))}
                              </div>
                            </div>
                          )}

                          {sec.podcasts.length > 0 && (
                            <div>
                              <div className="flex items-center justify-between mb-3">
                                <span className="ngo-mono-label text-[#810831]">
                                  Podcasts, Videos &amp; Conversations ({sec.podcasts.length})
                                </span>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {sec.podcasts.map((item) => (
                                  <ExternalResourceCard
                                    key={`podcast-${item.no}`}
                                    item={item}
                                    variant="podcast"
                                  />
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-dialog-title"
          onClick={() => setActivePostId(null)}
        >
          <div
            className="bg-white rounded-[24px] max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-black/8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-black/8">
              <div>
                <div className="text-xs font-semibold text-[#810831] mb-1">
                  {activePost.type} &middot; {activePost.author} &middot; {activePost.date}
                </div>
                <h3 id="story-dialog-title" className="text-xl font-bold text-[#1d1d1f] m-0">
                  {activePost.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActivePostId(null)}
                className="w-9 h-9 rounded-full bg-[#f5f5f7] hover:bg-black/10 flex items-center justify-center text-lg text-[#1d1d1f] shrink-0 cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-[15px] text-[#424245] leading-relaxed">
              {activePost.body.map((para, i) => (
                <p key={i} className="m-0">
                  {para}
                </p>
              ))}
            </div>

            <div className="px-6 py-4 bg-[#f5f5f7] border-t border-black/8 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#6e6e73]">
                Topic: {activePost.tag}
              </span>
              <Link
                className="btn btn-primary"
                to={RELATED_PORTFOLIO_MAP[activePost.id]?.to || "/portfolio#directory"}
              >
                {RELATED_PORTFOLIO_MAP[activePost.id]?.label || "Explore related portfolio →"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
