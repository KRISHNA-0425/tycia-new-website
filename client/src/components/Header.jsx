import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About TYCIA", to: "/about" },
  { label: "Our Portfolio", to: "/portfolio" },
  { label: "How We Incubate", to: "/how-we-incubate" },
  { label: "People", to: "/people" },
  { label: "Insights & Stories", to: "/insights" },
  { label: "Partner With Us", to: "/partner" },
  { label: "Careers", to: "/careers" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="site-header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="container header-inner">
        <Link className="brand-link" to="/" aria-label="TYCIA Foundation — Home">
          <span className="brand-logo-wrap">
            <img
              src="/assets/logos/tycia-logo.png"
              alt="TYCIA Foundation logo"
              width="44"
              height="49"
            />
          </span>
          <span className="brand-text">
            <span className="brand-title">TYCIA Foundation</span>
            <span className="brand-sub">Turn Your Concern Into Action</span>
          </span>
        </Link>

        <nav
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          id="primary-nav"
          aria-label="Primary navigation"
        >
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  aria-current={undefined}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-cta-mobile">
              <NavLink to="/support" className="nav-cta">
                Support TYCIA
              </NavLink>
            </li>
          </ul>
        </nav>

        <NavLink to="/support" className="nav-cta nav-cta-desktop">
          Support TYCIA
        </NavLink>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          <span>Menu</span>
        </button>
      </div>
    </header>
  );
}
