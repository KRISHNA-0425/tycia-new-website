import { useEffect, useState } from "react";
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

export default function InsightsPage() {
  const { insights, insightsMedia = [], insightsPodcasts = [] } = TYCIA_DATA;
  const { hash } = useLocation();
  const [activeType, setActiveType] = useState("all");
  const [activePostId, setActivePostId] = useState(null);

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

      {/* 01. Articles & Media Coverage from Shared Doc */}
      {insightsMedia.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <div className="section-header-stack">
              <h2>
                <span className="accent">01. Articles &amp; media coverage.</span>{" "}
                <span className="muted">Press features across criminal justice, Kashmir, and education.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {insightsMedia.map((item) => (
                <article
                  key={item.no}
                  className="bg-white rounded-[16px] border border-black/8 p-5 flex items-start gap-4"
                >
                  <span className="tnum text-xs font-bold text-[#b64400] bg-[#f5f5f7] rounded-full w-8 h-8 flex items-center justify-center shrink-0">
                    {String(item.no).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-[#1d1d1f] leading-snug mb-1.5">
                      {item.title}
                    </h3>
                    <div className="text-xs text-[#6e6e73] flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold text-[#810831]">{item.publication}</span>
                      <span>&middot;</span>
                      <span>{item.initiative}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 02. Podcasts, Videos & Conversations from Shared Doc */}
      {insightsPodcasts.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header-stack">
              <h2>
                <span className="accent">02. Podcasts, videos &amp; conversations.</span>{" "}
                <span className="muted">Talks, panels, and documentary dialogues.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {insightsPodcasts.map((item) => (
                <article
                  key={item.no}
                  className="bg-[#f5f5f7] rounded-[16px] border border-black/8 p-5 flex items-start gap-4"
                >
                  <span className="tnum text-xs font-bold text-white bg-[#810831] rounded-full w-8 h-8 flex items-center justify-center shrink-0">
                    {String(item.no).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-[#1d1d1f] leading-snug mb-1.5">
                      {item.title}
                    </h3>
                    <div className="text-xs text-[#6e6e73] flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold text-[#1d1d1f]">{item.leader}</span>
                      <span>&middot;</span>
                      <span>{item.platform}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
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
