import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PartnerPage() {
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [msg, setMsg] = useState("");
  const [feedback, setFeedback] = useState({ error: false, text: "" });

  useEffect(() => {
    document.title = "Partner With Us — TYCIA Foundation";
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !area || !msg.trim()) {
      setFeedback({
        error: true,
        text: "Please complete all required fields before submitting.",
      });
      return;
    }
    const subject = encodeURIComponent(`[TYCIA Partnership] ${area} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nOrganisation: ${org.trim() || "N/A"}\nEmail: ${email.trim()}\nPathway: ${area}\n\nMessage:\n${msg.trim()}`
    );
    setFeedback({
      error: false,
      text: "Enquiry validated! Opening your email client to send directly to tyciafoundation@gmail.com.",
    });
    window.location.href = `mailto:tyciafoundation@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Partner With Us</span>
          </div>
          <h1>
            <span className="accent">Partner with TYCIA.</span>{" "}
            <span className="muted">Combine capital, public systems &amp; lived mastery.</span>
          </h1>
          <p className="lead">
            When patient institutional partners back leaders rooted in the terrain, small sparks
            grow into durable social infrastructure. Choose a pathway below or write directly to our
            Delhi team.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header-stack">
            <h2>
              <span className="accent">Five ways to collaborate.</span>{" "}
              <span className="muted">Built around trust, co-creation &amp; measurable depth.</span>
            </h2>
          </div>

          <div className="cards-grid">
            <div className="prop-box" style={{ padding: "1.4rem" }}>
              <h3>1. CSR &amp; Philanthropic Partners</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Co-invest in a Reimagining portfolio theme, a priority geography (Kashmir, Delhi
                NCR, MP), or multi-year core institutional capacity.
              </p>
            </div>
            <div className="prop-box" style={{ padding: "1.4rem" }}>
              <h3>2. Government &amp; Public Institutions</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Collaborate on field pilots, prison administration partnerships, school convergence,
                and scalable public delivery models.
              </p>
            </div>
            <div className="prop-box" style={{ padding: "1.4rem" }}>
              <h3>3. Technical &amp; Knowledge Partners</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Contribute curriculum design, empirical M&amp;E research, legal/policy expertise,
                technology platforms, and impact evaluation.
              </p>
            </div>
            <div className="prop-box" style={{ padding: "1.4rem" }}>
              <h3>4. Mentors &amp; Practitioners</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Walk alongside proximate initiative leaders with specialist coaching in enterprise
                finance, mental health, or communications.
              </p>
            </div>
            <div className="prop-box highlight" style={{ padding: "1.4rem" }}>
              <h3>5. Community Leaders &amp; Changemakers</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-primary)" }}>
                Share a locally rooted idea or request an exploratory conversation.{" "}
                <em>
                  (Note: TYCIA currently engages through field relationships rather than a formal
                  open cohort application.)
                </em>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container prop-grid">
          <div>
            <h2>
              <span className="accent">Start a conversation.</span>{" "}
              <span className="muted">Our Delhi office team reads every note.</span>
            </h2>
            <p style={{ marginTop: "0.65rem", color: "var(--ink-secondary)" }}>
              Use this form to outline how you&rsquo;d like to collaborate—whether on CSR funding,
              research, speaking invitations, mentoring, or community referrals.
            </p>
            <div className="prop-box" style={{ marginTop: "1.25rem", padding: "1.3rem" }}>
              <h3 style={{ fontSize: "1.02rem", marginBottom: "0.5rem" }}>Direct Office Contact</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--ink-secondary)", margin: 0 }}>
                <strong>Email:</strong>{" "}
                <a href="mailto:tyciafoundation@gmail.com">tyciafoundation@gmail.com</a>
                <br />
                <strong>Phone:</strong> <a href="tel:+919999481241">+91 99994 81241</a> /{" "}
                <a href="tel:+919871192983">+91 98711 92983</a>
                <br />
                <strong>Address:</strong> N-33, 2nd Floor, Green Park Extension, New Delhi – 110016
              </p>
            </div>
          </div>

          <form className="prop-box" style={{ padding: "1.5rem" }} onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div>
                <label htmlFor="p-name" style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                  Full Name *
                </label>
                <input
                  className="form-control"
                  id="p-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="p-org" style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                  Organisation / Initiative
                </label>
                <input
                  className="form-control"
                  id="p-org"
                  type="text"
                  placeholder="Optional"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="p-email" style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                  Email Address *
                </label>
                <input
                  className="form-control"
                  id="p-email"
                  type="email"
                  required
                  placeholder="you@organisation.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="p-area" style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                  Area of Interest *
                </label>
                <select
                  className="form-control"
                  id="p-area"
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                >
                  <option value="">Select a pathway</option>
                  <option>CSR / Philanthropic Co-Investment</option>
                  <option>Government / Public System Partnership</option>
                  <option>Technical / Research Collaboration</option>
                  <option>Mentoring / Specialist Support</option>
                  <option>Community Leader Conversation</option>
                  <option>Speaking / Workshop Invitation</option>
                </select>
              </div>
              <div className="form-full">
                <label htmlFor="p-msg" style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                  Message *
                </label>
                <textarea
                  className="form-control"
                  id="p-msg"
                  rows="4"
                  required
                  placeholder="Share context on your enquiry, geography, or portfolio theme of interest..."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                />
              </div>
            </div>
            <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <button className="btn btn-primary" type="submit">
                Prepare Enquiry Email
              </button>
              {feedback.text && (
                <span
                  role="status"
                  aria-live="polite"
                  style={{
                    fontSize: "0.86rem",
                    fontWeight: 600,
                    color: feedback.error ? "var(--accent-warm)" : "var(--accent-primary)",
                  }}
                >
                  {feedback.text}
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
