import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

const CONTACT_EMAIL = "tyciafoundation@gmail.com";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "").trim();

export default function PartnerPage() {
  const [submitState, setSubmitState] = useState({ status: "idle", text: "" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      org: "",
      email: "",
      area: "",
      msg: "",
      botcheck: false,
    },
  });

  useEffect(() => {
    document.title = "Partner With Us — TYCIA Foundation";
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.prompt("Copy TYCIA's email address:", CONTACT_EMAIL);
    }
  };

  const onSubmit = async (data) => {
    setSubmitState({ status: "idle", text: "" });

    if (!WEB3FORMS_ACCESS_KEY) {
      setSubmitState({
        status: "unconfigured",
        text: `Online form delivery isn't activated yet (missing Web3Forms key). Please copy ${CONTACT_EMAIL} or click the email address on the left to reach our team.`,
      });
      return;
    }

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `[TYCIA Partnership] ${data.area} — ${data.name.trim()}`,
          from_name: "TYCIA Foundation Website",
          replyto: data.email.trim(),
          name: data.name.trim(),
          organisation: data.org.trim() || "N/A",
          email: data.email.trim(),
          pathway: data.area,
          message: data.msg.trim(),
          botcheck: data.botcheck,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        reset();
        setSubmitState({
          status: "success",
          text: "Enquiry sent successfully. Our Delhi office team will get back to you shortly.",
        });
      } else {
        setSubmitState({
          status: "error",
          text:
            result.message ||
            `Couldn't send your enquiry right now. Please try again or email ${CONTACT_EMAIL} directly.`,
        });
      }
    } catch {
      setSubmitState({
        status: "error",
        text: `Network error while sending. Please check your connection or email ${CONTACT_EMAIL} directly.`,
      });
    }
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
            When patient partners back leaders rooted in the terrain, small sparks become durable
            institutions. Choose a pathway or write to our Delhi team.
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
                Co-invest in a portfolio theme, priority region (Kashmir, Delhi NCR, MP), or
                multi-year core capacity.
              </p>
            </div>
            <div className="prop-box" style={{ padding: "1.4rem" }}>
              <h3>2. Government &amp; Public Institutions</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Collaborate on field pilots, prison partnerships, school convergence, and public
                delivery models.
              </p>
            </div>
            <div className="prop-box" style={{ padding: "1.4rem" }}>
              <h3>3. Technical &amp; Knowledge Partners</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Contribute curriculum design, M&amp;E research, legal/policy expertise, and
                technology.
              </p>
            </div>
            <div className="prop-box" style={{ padding: "1.4rem" }}>
              <h3>4. Mentors &amp; Practitioners</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Coach proximate leaders in enterprise finance, mental health, or communications.
              </p>
            </div>
            <div className="prop-box highlight" style={{ padding: "1.4rem" }}>
              <h3>5. Community Leaders &amp; Changemakers</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-primary)" }}>
                Share a locally rooted idea or start an exploratory conversation.{" "}
                <em>(TYCIA engages via field relationships rather than open cohorts.)</em>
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
              <div style={{ fontSize: "0.9rem", color: "var(--ink-secondary)", lineHeight: 1.7 }}>
                <div className="flex flex-wrap items-center gap-2">
                  <span>
                    <strong>Email:</strong>{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-white text-[#1d1d1f] border border-black/12 hover:border-[#810831]/40 hover:text-[#810831] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? "Copied!" : "Copy email"}
                  </button>
                </div>
                <div>
                  <strong>Phone:</strong> <a href="tel:+919999481241">+91 99994 81241</a> /{" "}
                  <a href="tel:+919871192983">+91 98711 92983</a>
                </div>
                <div>
                  <strong>Address:</strong> N-33, 2nd Floor, Green Park Extension, New Delhi – 110016
                </div>
              </div>
            </div>
          </div>

          <form
            className="prop-box"
            style={{ padding: "1.5rem" }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            {/* Hidden spam honeypot field supported by Web3Forms */}
            <input
              type="checkbox"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              style={{ display: "none" }}
              {...register("botcheck")}
            />

            <div className="form-grid">
              <div>
                <label htmlFor="p-name" style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                  Full Name *
                </label>
                <input
                  className="form-control"
                  id="p-name"
                  type="text"
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  {...register("name", {
                    required: "Please enter your full name.",
                    minLength: { value: 2, message: "Name must be at least 2 characters." },
                  })}
                />
                {errors.name && (
                  <p role="alert" className="text-xs font-medium text-[#b64400] mt-1 mb-0">
                    {errors.name.message}
                  </p>
                )}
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
                  {...register("org")}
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
                  placeholder="you@organisation.org"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email", {
                    required: "Please enter your email address.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address.",
                    },
                  })}
                />
                {errors.email && (
                  <p role="alert" className="text-xs font-medium text-[#b64400] mt-1 mb-0">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="p-area" style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                  Area of Interest *
                </label>
                <select
                  className="form-control"
                  id="p-area"
                  aria-invalid={Boolean(errors.area)}
                  {...register("area", {
                    required: "Please choose a collaboration pathway.",
                  })}
                >
                  <option value="">Select a pathway</option>
                  <option>CSR / Philanthropic Co-Investment</option>
                  <option>Government / Public System Partnership</option>
                  <option>Technical / Research Collaboration</option>
                  <option>Mentoring / Specialist Support</option>
                  <option>Community Leader Conversation</option>
                  <option>Speaking / Workshop Invitation</option>
                </select>
                {errors.area && (
                  <p role="alert" className="text-xs font-medium text-[#b64400] mt-1 mb-0">
                    {errors.area.message}
                  </p>
                )}
              </div>

              <div className="form-full">
                <label htmlFor="p-msg" style={{ display: "block", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                  Message *
                </label>
                <textarea
                  className="form-control"
                  id="p-msg"
                  rows="4"
                  placeholder="Share context on your enquiry, geography, or portfolio theme of interest..."
                  aria-invalid={Boolean(errors.msg)}
                  {...register("msg", {
                    required: "Please share a short message about your enquiry.",
                    minLength: { value: 10, message: "Please enter at least 10 characters." },
                  })}
                />
                {errors.msg && (
                  <p role="alert" className="text-xs font-medium text-[#b64400] mt-1 mb-0">
                    {errors.msg.message}
                  </p>
                )}
              </div>
            </div>

            {submitState.text && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-4 rounded-[12px] border px-4 py-3 text-sm font-medium ${
                  submitState.status === "success"
                    ? "bg-[#eef6f2] border-[#14532d]/20 text-[#14532d]"
                    : "bg-[#fdf2f6] border-[#810831]/20 text-[#810831]"
                }`}
              >
                <p className="m-0">{submitState.text}</p>
                {submitState.status !== "success" && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-2 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold bg-white text-[#1d1d1f] border border-black/12 hover:border-[#810831]/40 hover:text-[#810831] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? "Email copied!" : `Copy ${CONTACT_EMAIL}`}
                  </button>
                )}
              </div>
            )}

            <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <button
                className="btn btn-primary"
                type="submit"
                disabled={isSubmitting}
                style={isSubmitting ? { opacity: 0.7, cursor: "wait" } : undefined}
              >
                {isSubmitting ? "Sending enquiry..." : "Send Partnership Enquiry"}
              </button>
              <span className="text-xs text-[#6e6e73]">
                Sent directly without leaving this page.
              </span>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
