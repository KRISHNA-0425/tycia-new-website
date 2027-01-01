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
          <h1>
            <span className="accent">Trust-based backing</span>{" "}
            <span className="muted">for proximate leaders.</span>
          </h1>
          <p className="lead">
            Unrestricted support funds early seed capital, mentoring, and governance before
            initiatives qualify for traditional grants.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container cards-grid-2">
          <article className="prop-box highlight" style={{ padding: "1.65rem" }}>
            <h2>Support TYCIA Institutionally (India)</h2>
            <p style={{ marginTop: "0.65rem", color: "var(--ink-primary)" }}>
              Flexible institutional gifts strengthen TYCIA&rsquo;s core incubation team (56
              staff), M&amp;E learning, compliance, and seed grants across all four themes.
            </p>
            <p style={{ fontSize: "0.88rem", color: "var(--ink-secondary)" }}>
              NEFT/RTGS and institutional giving details are shared directly during onboarding via
              our finance desk.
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
              Statutory registrations and audited reports are published here after finance team
              verification.
            </p>
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Document / Disclosure</th>
                  <th>Purpose</th>
                  <th>Availability</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Registration, 12A, 80G &amp; CSR-1</strong></td>
                  <td>Indian tax-exemption &amp; CSR eligibility credentials</td>
                  <td><span className="badge badge-rel">Available during institutional onboarding</span></td>
                </tr>
                <tr>
                  <td><strong>FCRA Status</strong></td>
                  <td>Cross-border philanthropic contribution compliance</td>
                  <td><span className="badge badge-rel">Shared on request by Finance</span></td>
                </tr>
                <tr>
                  <td><strong>Annual Reports &amp; Audited Statements</strong></td>
                  <td>Programme outcomes, fund utilisation &amp; independent audit</td>
                  <td><span className="badge badge-geo">FY 2024–26 packet available on request</span></td>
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
