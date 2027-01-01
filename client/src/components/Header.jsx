import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "People", to: "/people" },
  { label: "Insights", to: "/insights" },
  { label: "Partner", to: "/partner" },
  { label: "Careers", to: "/careers" },
];

function getAnnouncement(pathname) {
  if (pathname.startsWith("/portfolio")) {
    return {
      text: "7-stage incubation model & 18 frontline initiatives across India.",
      label: "Jump to directory",
      to: "/portfolio#directory",
      tone: "is-emerald",
    };
  }
  if (pathname.startsWith("/careers")) {
    return {
      text: "Build social infrastructure with proximate leaders — explore open roles.",
      label: "View openings",
      to: "/careers#open-roles",
      tone: "is-amber",
    };
  }
  if (pathname.startsWith("/people")) {
    return {
      text: "Meet the team, changemakers & advisors behind TYCIA Foundation.",
      label: "Join our team",
      to: "/careers",
      tone: "is-wine",
    };
  }
  return {
    text: "15+ years backing frontline leaders — from Tihar prisons to Kashmir's border villages.",
    label: "Explore 18 initiatives",
    to: "/portfolio",
    tone: "is-wine",
  };
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const announcement = getAnnouncement(location.pathname);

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
    <>
      {/* FFWD-inspired context-colored top announcement bar */}
      <div className={`ngo-announcement-bar ${announcement.tone}`}>
        <span>{announcement.text}</span>
        <Link to={announcement.to}>{announcement.label} &rarr;</Link>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="site-header">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <div className="container header-inner">
          <Link className="brand-link" to="/" aria-label="TYCIA Foundation — Home">
            <span className="brand-logo-wrap">
              <img
                src="/assets/logos/TYCIA logo-Black.png"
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
                  <NavLink to={item.to} end={item.to === "/"}>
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
    </>
  );
}
