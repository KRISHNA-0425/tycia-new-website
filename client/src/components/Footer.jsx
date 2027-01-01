import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="container">
        <div className="footer-footnotes" aria-label="Institutional disclosures">
          <p>
            1. Impact figures across TYCIA Foundation&rsquo;s 18-initiative portfolio represent
            cumulative field reach recorded across Conflict Regions, Education, Youth Leadership,
            and Criminal Justice since initiation in 2010.
          </p>
          <p>
            2. TYCIA Foundation (Turn Your Concern Into Action) was initiated in October 2010 and
            formally registered in 2011. Tax-exemption and statutory compliance identifiers (12A,
            80G, FCRA, CSR-1) are shared during institutional onboarding via{" "}
            <Link to="/support" className="underline text-inherit">
              Support &amp; Compliance
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="footer-obsidian">
        <div className="container">
          <div className="footer-prestige-cta">
            <div>
              <div className="footer-cta-eyebrow">
                <span className="footer-cta-dot" aria-hidden="true" />
                Back Proximate Leadership
              </div>
              <h2>Ready to stand behind a founder closest to the challenge?</h2>
            </div>
            <div className="footer-cta-actions">
              <Link className="footer-btn-primary" to="/partner">
                Partner With TYCIA &rsaquo;
              </Link>
              <Link className="footer-btn-glass" to="/support">
                Support &amp; Disclosures &#8599;
              </Link>
            </div>
          </div>

          <div className="footer-crumb">
            <div className="footer-crumb-left">
              <span className="footer-crumb-badge">
                <img src="/assets/logos/TYCIA logo-White.png" alt="TYCIA mark" />
              </span>
              <span>&rsaquo;</span>
              <span>TYCIA Foundation Portfolio</span>
            </div>
            <div className="text-[#86868b]">
              Initiated Oct 2010 &middot; Registered 2011 &middot; 18 Initiatives
            </div>
          </div>

          <div className="footer-grid">
            <div className="footer-col">
              <div className="footer-brand">
                <div className="footer-logo-box">
                  <img src="/assets/logos/TYCIA logo-White.png" alt="TYCIA Foundation logo" />
                </div>
                <div>
                  <div className="font-[var(--font-display)] text-[15px] font-bold text-white">
                    TYCIA Foundation
                  </div>
                  <div className="text-[12px] text-[#a1a1a6]">
                    Social Enterprise &amp; Leadership Incubator
                  </div>
                </div>
              </div>
              <p className="m-0 max-w-[34ch] text-[13px] leading-[1.55] text-[#a1a1a6]">
                Backing proximate leaders to start, strengthen, and scale solutions to social
                challenges caused by structural disadvantages.
              </p>
              <div className="footer-socials" aria-label="Social media channels">
                <a
                  className="footer-social-btn"
                  href="https://www.instagram.com/tyciafoundation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TYCIA Instagram"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  className="footer-social-btn"
                  href="https://www.facebook.com/TYCIAFoundation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TYCIA Facebook"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  className="footer-social-btn"
                  href="https://x.com/tycia_1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TYCIA X"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  className="footer-social-btn"
                  href="https://www.linkedin.com/company/tycia-foundation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TYCIA LinkedIn"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h3>Reimagining Portfolio</h3>
              <ul>
                <li><Link to="/theme?theme=conflict">01. Regions of Conflict</Link></li>
                <li><Link to="/theme?theme=education">02. Education</Link></li>
                <li><Link to="/theme?theme=youth">03. Youth Leadership</Link></li>
                <li><Link to="/theme?theme=criminal-justice">04. Criminal Justice</Link></li>
                <li><Link to="/portfolio">Full Portfolio Directory</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Institution</h3>
              <ul>
                <li><Link to="/about">About &amp; Theory of Change</Link></li>
                <li><Link to="/portfolio#incubation">How We Incubate</Link></li>
                <li><Link to="/people">People &amp; Changemakers</Link></li>
                <li><Link to="/insights">Insights &amp; Stories</Link></li>
                <li><Link to="/partner">Partner With Us</Link></li>
                <li><Link to="/careers">Careers &amp; Open Roles</Link></li>
                <li><Link to="/support">Support &amp; Compliance</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Office &amp; Direct Contact</h3>
              <ul>
                <li className="text-[#d2d2d7]">
                  N-33, 2nd Floor, Green Park Extension, New Delhi &ndash; 110016
                </li>
                <li><a href="mailto:tyciafoundation@gmail.com">tyciafoundation@gmail.com</a></li>
                <li><a href="tel:+919999481241">+91 99994 81241</a></li>
                <li><a href="tel:+919871192983">+91 98711 92983</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div>
              Copyright &copy; 2026 TYCIA Foundation (Turn Your Concern Into Action). All rights
              reserved.
            </div>
            <div className="footer-legal-links">
              <Link to="/about">Theory of Change</Link>
              <span className="sep">|</span>
              <Link to="/portfolio#incubation">9-Point Incubator Menu</Link>
              <span className="sep">|</span>
              <Link to="/portfolio">18 Initiatives</Link>
              <span className="sep">|</span>
              <Link to="/support">12A &middot; 80G &middot; FCRA &middot; CSR-1</Link>
            </div>
            <div className="footer-locale-pill">New Delhi, India</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
