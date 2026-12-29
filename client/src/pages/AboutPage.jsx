import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const timelineRef = useRef(null);

  useEffect(() => {
    document.title = "About TYCIA — Social Enterprise & Leadership Incubator";

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !timelineRef.current) return;

    const ctx = gsap.context(() => {
      const progressLine = timelineRef.current.querySelector(".timeline-progress-line");
      const items = gsap.utils.toArray(".timeline-item", timelineRef.current);

      if (progressLine) {
        gsap.set(progressLine, { scaleY: 0 });
      }
      gsap.set(items, { opacity: 0.08, scale: 0.86, y: 24 });

      const master = gsap.timeline({
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 42%",
          end: "+=700",
          scrub: 0.8,
        },
      });

      if (progressLine) {
        master.to(
          progressLine,
          {
            scaleY: 1,
            ease: "none",
            duration: items.length,
          },
          0
        );
      }

      items.forEach((item, idx) => {
        master.to(
          item,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            backgroundColor: idx === items.length - 1 ? "#fdf2f6" : "#ffffff",
            borderColor: "rgba(129, 8, 49, 0.22)",
            boxShadow: "0 12px 28px rgba(0, 0, 0, 0.09)",
            ease: "back.out(1.4)",
            duration: 1,
          },
          idx * 0.85
        );
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>About TYCIA</span>
          </div>
          <h1>
            <span className="accent">About TYCIA.</span>{" "}
            <span className="muted">An institution built around the leaders closest to the crisis.</span>
          </h1>
          <p className="lead">
            Since 2010, TYCIA (Turn Your Concern Into Action) Foundation has backed proximate
            leaders with the trust, capital, and systems to build lasting social change.
          </p>
        </div>
      </section>

      {/* Story & Timeline */}
      <section className="section">
        <div className="container prop-grid">
          <div>
            <h2>
              <span className="accent">Our Story.</span>{" "}
              <span className="muted">From a restless Dwarka classroom spark to a multi-state incubator.</span>
            </h2>
            <p style={{ marginTop: "0.9rem", color: "var(--apple-muted)" }}>
              TYCIA began in October 2010 when Mohit Raj and Saanchi Marwaha saw migrant children in
              Dwarka, Delhi shut out of school. Registered in 2011, our first initiative,{" "}
              <em>Pathshala</em>, condensed foundational learning so children could enter
              age-appropriate classrooms.
            </p>
            <p style={{ color: "var(--apple-muted)" }}>
              Over 15 years, TYCIA grew into an incubator backing people-led institutions inside
              prisons, border villages, tribal belts, and government schools.
            </p>
            <h3 style={{ marginTop: "1.75rem", marginBottom: "0.6rem", color: "var(--apple-wine)" }}>
              Why Back Proximate Leaders?
            </h3>
            <p style={{ color: "var(--apple-muted)" }}>
              People living through exclusion hold sharper insight and deeper accountability than
              outside consultants&mdash;yet rarely get stage-zero capital. TYCIA holds the
              institutional scaffolding while they lead.
            </p>

            <div className="story-stat-strip" aria-label="TYCIA cumulative growth highlights">
              <div className="story-stat-tile">
                <div className="story-stat-val tnum">15+ Yrs</div>
                <div className="story-stat-lbl">Backing frontline grit since Oct 2010</div>
              </div>
              <div className="story-stat-tile">
                <div className="story-stat-val tnum">18</div>
                <div className="story-stat-lbl">Initiatives across 4 Reimagining themes</div>
              </div>
              <div className="story-stat-tile">
                <div className="story-stat-val tnum">$5M+</div>
                <div className="story-stat-lbl">Patient capital deployed across India</div>
              </div>
            </div>

            <div className="story-future-card">
              <h3>
                What Comes Next &mdash; <span style={{ color: "#ff8cc2" }}>And Much More to Come</span>
              </h3>
              <p>
                Deepening border-region enterprises, expanding second-chance prison fellowships
                nationwide, scaling girls&rsquo; STEM classrooms, and backing alumni founders.
              </p>
            </div>
          </div>

          <div className="prop-box">
            <h3 style={{ marginBottom: "1rem" }}>
              <span className="accent">15-Year</span> Institutional Evolution &amp; Horizon
            </h3>
            <div className="timeline" ref={timelineRef}>
              <span className="timeline-progress-line" aria-hidden="true" />
              <div className="timeline-item">
                <div className="timeline-year">2010–2011</div>
                <strong>Founding &amp; Pathshala Launch</strong>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-secondary)", margin: "0.2rem 0 0" }}>
                  Launched Pathshala in Dwarka (2010); registered TYCIA Foundation in 2011.
                </p>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2015–2016</div>
                <strong>Rural, Tribal &amp; Youth Expansion</strong>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-secondary)", margin: "0.2rem 0 0" }}>
                  Piloted Social Farm in MP, launched Leadership Collective &amp; Pagdandi Yatra, and led Nepal Earthquake relief.
                </p>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2017–2019</div>
                <strong>Incubating Justice Reform</strong>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-secondary)", margin: "0.2rem 0 0" }}>
                  Co-created Project Second Chance (2017), launched Project Unlearn (2018), Kunji helpline &amp; BLPS.
                </p>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2020–2021</div>
                <strong>Pandemic Response &amp; Kashmir Enterprise</strong>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-secondary)", margin: "0.2rem 0 0" }}>
                  Delivered 11 COVID-19 interventions &amp; APV smart classrooms; co-founded Project Jazba in North Kashmir.
                </p>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2022–2026</div>
                <strong>Wings for HER &amp; Global Philanthropy</strong>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-secondary)", margin: "0.2rem 0 0" }}>
                  Launched Delhi STEM programme and US 501(c)(3) sister platform Fundable Inc., reaching 11,500+ justice-impacted lives.
                </p>
              </div>
              <div className="timeline-item timeline-item--future">
                <div className="timeline-year">2026 &amp; Beyond</div>
                <strong>The Next Decade &mdash; And Much More to Come</strong>
                <p style={{ fontSize: "0.86rem", color: "var(--apple-ink)", margin: "0.25rem 0 0" }}>
                  Scaling conflict-zone enterprises, prison-to-entrepreneurship fellowships, girls&rsquo; STEM pipelines, and tomorrow&rsquo;s proximate founders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Theory of Change */}
      <section className="section section-soft">
        <div className="container">
          <div className="cards-grid">
            <div className="prop-box" style={{ padding: "1.5rem" }}>
              <h3>Our Mission</h3>
              <p style={{ marginTop: "0.65rem", fontSize: "0.93rem", color: "var(--ink-secondary)" }}>
                Back proximate leaders and build equitable systems in education, justice, healthcare, and dignified livelihoods.
              </p>
            </div>
            <div className="prop-box" style={{ padding: "1.5rem" }}>
              <h3>Our Vision</h3>
              <p style={{ marginTop: "0.65rem", fontSize: "0.93rem", color: "var(--ink-secondary)" }}>
                A society where change is designed and led by people closest to the challenge, with institutions following community agency.
              </p>
            </div>
            <div className="prop-box highlight" style={{ padding: "1.5rem" }}>
              <h3>Theory of Change</h3>
              <p style={{ marginTop: "0.65rem", fontSize: "0.93rem", color: "var(--ink-primary)" }}>
                When proximate leaders receive{" "}
                <strong>trust, catalytic capital, capability, networks, and institutional backing</strong>,
                they build durable solutions that scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Incubation Philosophy Principles */}
      <section className="section">
        <div className="container">
          <div className="section-header-stack">
            <h2>
              <span className="accent">Incubation philosophy.</span>{" "}
              <span className="muted">Six non-negotiables behind every partnership.</span>
            </h2>
            <p className="lead" style={{ marginTop: "0.5rem" }}>
              Agency over charity. Trust over control &mdash; translated into daily operational commitments.
            </p>
          </div>

          <div className="cards-grid">
            <div className="prop-box">
              <h3>1. Privilege the leader</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Centre the person who carries lived understanding and long-term commitment to the community.
              </p>
            </div>
            <div className="prop-box">
              <h3>2. Build with, not for</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Agency over charity; trust over control. Co-design every intervention alongside participants.
              </p>
            </div>
            <div className="prop-box">
              <h3>3. Stay close to the field</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Embed inside prisons, border villages, and classrooms rather than designing from metropolitan silos.
              </p>
            </div>
            <div className="prop-box">
              <h3>4. Adapt to context</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Reject one-size-fits-all templates; tailor models to local language, conflict, or climate realities.
              </p>
            </div>
            <div className="prop-box">
              <h3>5. Care with execution discipline</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Combine trauma-informed care and solidarity with rigorous governance, finance, and delivery systems.
              </p>
            </div>
            <div className="prop-box">
              <h3>6. Measure what changes</h3>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.9rem", color: "var(--ink-secondary)" }}>
                Track context-bound indicators with dates and definitions, and document failed pilots as honestly as scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Geographies & Institutional Profile */}
      <section className="section section-soft" id="geographies">
        <div className="container">
          <div className="section-header-stack">
            <h2>
              <span className="accent">Where we work.</span>{" "}
              <span className="muted">Active Indian corridors, completed pilots &amp; transparency disclosures.</span>
            </h2>
            <p className="lead" style={{ marginTop: "0.5rem" }}>
              Distinguishing active Indian field operations from completed regional partnerships and statutory records.
            </p>
          </div>

          <div className="data-table-wrap" style={{ marginBottom: "2rem" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Geography</th>
                  <th>Status</th>
                  <th>Context &amp; Portfolio Initiatives</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Delhi NCR</strong></td>
                  <td><span className="badge badge-rel">Current Active</span></td>
                  <td>Headquarters (Green Park Extension); Pathshala (Dwarka), Wings for HER – STEM, Better Life Prison School (Tihar &amp; Gurugram), Kunji helpline, Leadership Collective.</td>
                </tr>
                <tr>
                  <td><strong>Jammu &amp; Kashmir</strong></td>
                  <td><span className="badge badge-rel">Current Active</span></td>
                  <td>Line of Control border villages in North Kashmir; Project Jazba (200+ enterprises, 8,000+ residents) and Saksham street-vendor recovery.</td>
                </tr>
                <tr>
                  <td><strong>Madhya Pradesh (Satpura)</strong></td>
                  <td><span className="badge badge-stage">Active &amp; Legacy</span></td>
                  <td>Korku tribal education (1000 &amp; You), Pagdandi Yatra rural immersion, and concluded Social Farm collective (2015 climate-risk learning).</td>
                </tr>
                <tr>
                  <td><strong>Uttarakhand</strong></td>
                  <td><span className="badge badge-legacy">Historical (2020–21)</span></td>
                  <td>APV School smart-classroom partnership (Digital Mountains: 7 classrooms, 80+ students, 7 teachers).</td>
                </tr>
                <tr>
                  <td><strong>Cross-Border &amp; Global Learning</strong></td>
                  <td><span className="badge badge-geo">Crisis &amp; Ecosystem</span></td>
                  <td>Nepal Earthquake (2015) &amp; Turkey–Syria Border (2023) relief; Fundable Inc. (US 501(c)(3) sister platform); fellowships in USA, Sweden, Austria, Singapore &amp; capacity building in Nigeria/Malawi.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="prop-box is-centered-card" style={{ padding: "1.65rem" }}>
            <h3>Institutional Profile &amp; Statutory Disclosures</h3>
            <p style={{ marginTop: "0.5rem", fontSize: "0.92rem", color: "var(--ink-secondary)" }}>
              <strong>Legal Name:</strong> Turn Your Concern Into Action (TYCIA) Foundation (initiated 2010, formally registered 2011 in India).
              <br />
              <strong>Registered Office:</strong> N-33, 2nd Floor, Green Park Extension, New Delhi – 110016.
              <br />
              <strong>Statutory Certificates (12A, 80G, CSR-1, FCRA) &amp; Audited Financials:</strong>{" "}
              Following TYCIA’s transparency standards, certificate PDFs and FY 2024–26 audited financial statements are being verified for current validity prior to public upload. Contact{" "}
              <a href="mailto:tyciafoundation@gmail.com">tyciafoundation@gmail.com</a> for institutional due-diligence packets.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
