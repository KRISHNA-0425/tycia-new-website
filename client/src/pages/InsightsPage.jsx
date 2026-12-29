import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { TYCIA_DATA } from "../data/tyciaData";
import TyciaCornerLogo from "../components/TyciaCornerLogo";

const IMG_MAP = {
  "decentralising-philanthropy": "/assets/img/fundable-cover.jpg",
  "climate-extreme-poverty": "/assets/img/social-farm-cover.png",
  "noor-ayesha-story": "/assets/img/unnati-1.jpg",
  "disha-story": "/assets/img/digital-mount-1.jpg",
  "social-farm-learning": "/assets/img/korku-1.jpg",
  "tedx-talks": "/assets/img/youth-1.jpg",
};

const FILTER_TYPES = [
  "all",
  "Essays & Publications",
  "Leader Stories",
  "Case Studies",
  "Media & Talks",
];

export default function InsightsPage() {
  const { insights } = TYCIA_DATA;
  const { hash } = useLocation();
  const [activeType, setActiveType] = useState("all");
  const [activePostId, setActivePostId] = useState(null);
  const dialogRef = useRef(null);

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
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activePostId && typeof dlg.showModal === "function" && !dlg.open) {
      dlg.showModal();
    } else if (!activePostId && dlg.open) {
      dlg.close();
    }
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
            Field voices, honest learnings from what broke and what scaled, and essays on backing
            proximate leaders.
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
                    src={IMG_MAP[post.id] || "/assets/img/story-hero.jpg"}
                    alt={post.title}
                    loading="lazy"
                  />
                  <TyciaCornerLogo />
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

      <dialog
        ref={dialogRef}
        className="article-modal"
        aria-labelledby="modal-title"
        onCancel={(e) => {
          e.preventDefault();
          setActivePostId(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActivePostId(null);
        }}
      >
        {activePost && (
          <>
            <div className="modal-head">
              <div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "var(--accent-primary)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {activePost.type} &middot; {activePost.author} &middot; {activePost.geography}
                </div>
                <h2 id="modal-title" style={{ fontSize: "1.5rem" }}>
                  {activePost.title}
                </h2>
              </div>
              <button
                className="modal-close"
                type="button"
                aria-label="Close article"
                onClick={() => setActivePostId(null)}
              >
                &times;
              </button>
            </div>
            <div className="modal-body">
              {activePost.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
