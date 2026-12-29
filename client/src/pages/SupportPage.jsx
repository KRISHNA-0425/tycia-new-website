import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function SupportPage() {
  useEffect(() => {
    document.title = "Support TYCIA — Institutional & Portfolio Giving | TYCIA Foundation";
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Support TYCIA</span>
          </div>
          <h1>Trust-based backing for proximate leaders.</h1>
          <p className="lead">
            Unrestricted institutional support allows TYCIA to provide early catalytic capital,
            mentoring, governance guardrails, and rapid crisis accompaniment before initiatives
            qualify for traditional institutional grants.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container cards-grid-2">
          <article className="prop-box highlight" style={{ padding: "1.65rem" }}>
            <h2>Support TYCIA Institutionally (India)</h2>
            <p style={{ marginTop: "0.65rem", color: "var(--ink-primary)" }}>
              Flexible institutional contributions strengthen TYCIA&rsquo;s core incubation team
              (56 full-time staff), M&amp;E learning, compliance infrastructure, and seed support
              across all four Reimagining themes.
            </p>
            <p style={{ fontSize: "0.88rem", color: "var(--ink-secondary)" }}>
              <em>Pre-launch note:</em> Verified Indian payment gateway (PayU/Razorpay/UPI) and
              NEFT/RTGS bank details are undergoing final finance sign-off before replacing legacy
              links.
            </p>
            <div className="btn-group" style={{ marginTop: "1rem" }}>
              <a
                className="btn btn-primary"
                href="mailto:tyciafoundation@gmail.com?subject=Contribution%20%E2%80%94%20TYCIA%20Foundation"
              >
                Request verified giving details
              </a>
            </div>
          </article>

          <article className="prop-box" style={{ padding: "1.65rem" }}>
            <h2>Support a Portfolio Initiative or Global Route</h2>
            <p style={{ marginTop: "0.65rem", color: "var(--ink-secondary)" }}>
              Supporters may also engage directly with individual portfolio platforms or
              cross-border trust-based giving channels:
            </p>
            <ul style={{ fontSize: "0.91rem", color: "var(--ink-secondary)", paddingLeft: "1.15rem", marginBottom: "1.1rem" }}>
              <li>
                <a href="https://www.projectjazba.com/" target="_blank" rel="noopener noreferrer">
                  <strong>Project Jazba</strong>
                </a>{" "}
                — Enterprise incubation in North Kashmir border villages
              </li>
              <li>
                <a href="https://www.projectsecondchance.in/" target="_blank" rel="noopener noreferrer">
                  <strong>Project Second Chance</strong>
                </a>{" "}
                — Prison reform &amp; rehabilitation across North India
              </li>
              <li>
                <Link to="/initiative?id=fundable">
                  <strong>Fundable Inc. (US 501(c)(3))</strong>
                </Link>{" "}
                — Independent U.S.-registered sister platform for direct Global North–South giving
              </li>
            </ul>
            <Link className="link-arrow" to="/portfolio">
              Browse all portfolio initiatives
            </Link>
          </article>
        </div>
      </section>

      {/* Compliance & Transparency */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header-stack">
            <h2>Compliance, Statutory Disclosures &amp; Reporting</h2>
            <p className="lead" style={{ marginTop: "0.4rem" }}>
              Following TYCIA&rsquo;s transparency standards, statutory registrations and financial
              reports are published here only after current validity is verified by our finance and
              compliance team.
            </p>
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Document / Disclosure</th>
                  <th>Purpose</th>
                  <th>Pre-Launch Verification Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Registration, 12A, 80G &amp; CSR-1</strong></td>
                  <td>Indian tax-exemption &amp; CSR eligibility credentials</td>
                  <td><span className="badge badge-stage">Verification in progress for 2026 upload</span></td>
                </tr>
                <tr>
                  <td><strong>FCRA Status</strong></td>
                  <td>Cross-border philanthropic contribution compliance</td>
                  <td><span className="badge badge-stage">Confirming active status with Finance</span></td>
                </tr>
                <tr>
                  <td><strong>Annual Reports &amp; Audited Statements</strong></td>
                  <td>Programme outcomes, fund utilisation &amp; independent audit</td>
                  <td><span className="badge badge-stage">FY 2024–26 packet available on request</span></td>
                </tr>
                <tr>
                  <td><strong>Donation Acknowledgements</strong></td>
                  <td>Official receipts &amp; utilisation summaries</td>
                  <td>
                    Issued via{" "}
                    <a href="mailto:tyciafoundation@gmail.com">tyciafoundation@gmail.com</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
