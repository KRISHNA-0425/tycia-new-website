/* Shared Navigation, Footer, Badge Helpers & Interactive Components */

(function () {
  const NAV_ITEMS = [
    { label: "Home", href: "index.html", key: "home" },
    { label: "About TYCIA", href: "about.html", key: "about" },
    { label: "Our Portfolio", href: "portfolio.html", key: "portfolio" },
    { label: "How We Incubate", href: "how-we-incubate.html", key: "incubate" },
    { label: "People", href: "people.html", key: "people" },
    { label: "Insights & Stories", href: "insights.html", key: "insights" },
    { label: "Partner With Us", href: "partner.html", key: "partner" },
    { label: "Support TYCIA", href: "support.html", key: "support", cta: true }
  ];

  function renderHeader(activeKey) {
    const header = document.getElementById("site-header");
    if (!header) return;

    const navLinksOnly = NAV_ITEMS.filter((i) => !i.cta);
    const ctaItem = NAV_ITEMS.find((i) => i.cta);

    const linksHtml = navLinksOnly.map((item) => {
      const current = item.key === activeKey ? ' aria-current="page"' : "";
      return `<li><a href="${item.href}"${current}>${item.label}</a></li>`;
    }).join("") + (ctaItem
      ? `<li class="nav-cta-mobile"><a href="${ctaItem.href}" class="nav-cta"${ctaItem.key === activeKey ? ' aria-current="page"' : ""}>${ctaItem.label}</a></li>`
      : "");

    const desktopCtaHtml = ctaItem
      ? `<a href="${ctaItem.href}" class="nav-cta nav-cta-desktop"${ctaItem.key === activeKey ? ' aria-current="page"' : ""}>${ctaItem.label}</a>`
      : "";

    header.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <div class="container header-inner">
        <a class="brand-link" href="index.html" aria-label="TYCIA Foundation — Home">
          <span class="brand-logo-wrap">
            <img src="assets/logos/tycia-logo.png" alt="TYCIA Foundation logo" width="44" height="49">
          </span>
          <span class="brand-text">
            <span class="brand-title">TYCIA Foundation</span>
            <span class="brand-sub">Turn Your Concern Into Action</span>
          </span>
        </a>

        <nav class="main-nav" id="primary-nav" aria-label="Primary navigation">
          <ul class="nav-links">${linksHtml}</ul>
        </nav>

        ${desktopCtaHtml}

        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <span>Menu</span>
        </button>
      </div>
    `;

    const toggle = header.querySelector(".menu-toggle");
    const nav = header.querySelector("#primary-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    footer.innerHTML = `
      <div class="container">
        <div class="footer-footnotes" aria-label="Institutional disclosures">
          <p>1. Impact figures across TYCIA Foundation&rsquo;s 18-initiative portfolio represent cumulative field reach recorded across Conflict Regions, Education, Youth Leadership, and Criminal Justice since initiation in 2010.</p>
          <p>2. TYCIA Foundation (Turn Your Concern Into Action) was initiated in October 2010 and formally registered in 2011. Tax-exemption and statutory compliance identifiers (12A, 80G, FCRA, CSR-1) are shared during institutional onboarding via <a href="support.html" style="color:inherit; text-decoration:underline;">Support &amp; Compliance</a>.</p>
        </div>
      </div>

      <div class="footer-obsidian">
        <div class="container">
          <div class="footer-prestige-cta">
            <div>
              <div class="footer-cta-eyebrow">
                <span class="footer-cta-dot" aria-hidden="true"></span>
                Back Proximate Leadership
              </div>
              <h2>Ready to stand behind a founder closest to the challenge?</h2>
            </div>
            <div class="footer-cta-actions">
              <a class="footer-btn-primary" href="partner.html">Partner With TYCIA &rsaquo;</a>
              <a class="footer-btn-glass" href="support.html">Support &amp; Disclosures &nearr;</a>
            </div>
          </div>

          <div class="footer-crumb">
            <div class="footer-crumb-left">
              <span class="footer-crumb-badge"><img src="assets/logos/tycia-logo.png" alt="TYCIA mark"></span>
              <span>&rsaquo;</span>
              <span>TYCIA Foundation Portfolio</span>
            </div>
            <div style="color:#86868b;">Initiated Oct 2010 &middot; Registered 2011 &middot; 18 Initiatives</div>
          </div>

          <div class="footer-grid">
            <div class="footer-col">
              <div class="footer-brand">
                <div class="footer-logo-box">
                  <img src="assets/logos/tycia-logo.png" alt="TYCIA Foundation logo">
                </div>
                <div>
                  <div style="font-family:var(--font-display); font-size:15px; font-weight:700; color:#ffffff;">TYCIA Foundation</div>
                  <div style="font-size:12px; color:#a1a1a6;">Social Enterprise &amp; Leadership Incubator</div>
                </div>
              </div>
              <p style="font-size:13px; color:#a1a1a6; max-width:34ch; margin:0; line-height:1.55;">
                Backing proximate leaders to start, strengthen, and scale solutions to social challenges caused by structural disadvantages.
              </p>
              <div class="footer-socials" aria-label="Social media channels">
                <a class="footer-social-btn" href="https://www.instagram.com/tyciafoundation/" target="_blank" rel="noopener noreferrer" aria-label="TYCIA Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a class="footer-social-btn" href="https://www.facebook.com/TYCIAFoundation/" target="_blank" rel="noopener noreferrer" aria-label="TYCIA Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a class="footer-social-btn" href="https://twitter.com/tycia_1" target="_blank" rel="noopener noreferrer" aria-label="TYCIA X">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a class="footer-social-btn" href="https://www.linkedin.com/company/projectsecondchance/" target="_blank" rel="noopener noreferrer" aria-label="TYCIA LinkedIn">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
              </div>
            </div>

            <div class="footer-col">
              <h3>Reimagining Portfolio</h3>
              <ul>
                <li><a href="theme.html?theme=conflict">01. Regions of Conflict</a></li>
                <li><a href="theme.html?theme=education">02. Education</a></li>
                <li><a href="theme.html?theme=youth">03. Youth Leadership</a></li>
                <li><a href="theme.html?theme=criminal-justice">04. Criminal Justice</a></li>
                <li><a href="portfolio.html">Full Portfolio Directory</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Institution</h3>
              <ul>
                <li><a href="about.html">About &amp; Theory of Change</a></li>
                <li><a href="how-we-incubate.html">How We Incubate</a></li>
                <li><a href="people.html">People &amp; Changemakers</a></li>
                <li><a href="insights.html">Insights &amp; Stories</a></li>
                <li><a href="partner.html">Partner With Us</a></li>
                <li><a href="support.html">Support &amp; Compliance</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Office &amp; Direct Contact</h3>
              <ul>
                <li style="color:#d2d2d7;">N-33, 2nd Floor, Green Park Extension, New Delhi &ndash; 110016</li>
                <li><a href="mailto:tyciafoundation@gmail.com">tyciafoundation@gmail.com</a></li>
                <li><a href="tel:+919999481241">+91 99994 81241</a></li>
                <li><a href="tel:+919871192983">+91 98711 92983</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <div>Copyright &copy; 2026 TYCIA Foundation (Turn Your Concern Into Action). All rights reserved.</div>
            <div class="footer-legal-links">
              <a href="about.html">Theory of Change</a><span class="sep">|</span>
              <a href="how-we-incubate.html">9-Point Incubator Menu</a><span class="sep">|</span>
              <a href="portfolio.html">18 Initiatives</a><span class="sep">|</span>
              <a href="support.html">Governance &amp; Disclosures</a>
            </div>
            <div class="footer-locale-pill">New Delhi, India</div>
          </div>
        </div>
      </div>
    `;
  }

  function formatDomain(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return "Website";
    }
  }

  const SDG_META = {
    1: { title: "No Poverty", color: "#E5243B", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="2"/><path d="M5 19v-5a3 3 0 0 1 6 0v5"/><circle cx="16.5" cy="9" r="1.6"/><path d="M13.5 19v-4a2.5 2.5 0 0 1 5 0v4"/></svg>` },
    2: { title: "Zero Hunger", color: "#DDA63A", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M8 9c0-1.5 1-2.5 1-4"/><path d="M12 9c0-1.5 1-2.5 1-4"/><path d="M16 9c0-1.5 1-2.5 1-4"/></svg>` },
    3: { title: "Good Health & Well-being", color: "#4C9F38", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13h4l2.5-6 4 11 2.5-5H21"/><path d="M17.5 6.5a2.5 2.5 0 0 1 3.5 3.5L17.5 13.5 14 10a2.5 2.5 0 0 1 3.5-3.5z"/></svg>` },
    4: { title: "Quality Education", color: "#C5192D", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H12v16H4.5A2.5 2.5 0 0 1 2 17.5z"/><path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H12v16h7.5a2.5 2.5 0 0 0 2.5-2.5z"/></svg>` },
    5: { title: "Gender Equality", color: "#FF3A21", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="4.5"/><path d="M12 13.5V21"/><path d="M9 18h6"/><path d="M10 8.2h4M10 10.2h4"/></svg>` },
    8: { title: "Decent Work & Economic Growth", color: "#A21942", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="M6 20v-5"/><path d="M11 20v-8"/><path d="M16 20v-11"/><path d="M5 12l5-4 4 2 5-5"/><path d="M15 5h4v4"/></svg>` },
    9: { title: "Industry, Innovation & Infrastructure", color: "#FD6925", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/><path d="M12 12L4 7.5"/></svg>` },
    10: { title: "Reduced Inequalities", color: "#DD1367", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M8.5 10h7"/><path d="M8.5 14h7"/></svg>` },
    13: { title: "Climate Action", color: "#3F7E44", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M8 14c1.5-3 4.5-4.5 8-4-1 3.5-3.5 5.5-8 4z"/></svg>` },
    16: { title: "Peace, Justice & Strong Institutions", color: "#00689D", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15"/><path d="M7 19h10"/><path d="M5 8h14"/><path d="M5 8l-2 5h4z"/><path d="M19 8l-2 5h4z"/></svg>` },
    17: { title: "Partnerships for the Goals", color: "#19486A", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><circle cx="8.5" cy="14.5" r="3.5"/><circle cx="15.5" cy="14.5" r="3.5"/></svg>` }
  };

  const INITIATIVE_SDGS = {
    "project-jazba": [3, 5, 8, 16],
    "second-chance": [4, 8, 10, 16],
    "unlearn": [4, 5, 10, 16],
    "pathshala": [1, 4, 10],
    "wings-for-her": [4, 5, 8, 10],
    "1000-and-you": [1, 4, 10],
    "sage-school": [3, 4, 5],
    "apv": [4, 9, 10],
    "leadership-collective": [5, 10, 16, 17],
    "pagdandi-yatra": [4, 10, 17],
    "kunji": [3, 8, 10, 16],
    "blps": [4, 8, 10, 16],
    "project-rihai": [1, 10, 16],
    "alt": [4, 10, 16],
    "eco-reform": [8, 13, 16],
    "social-farm": [1, 2, 8, 13],
    "disaster-relief": [1, 2, 3, 10],
    "fundable": [10, 17]
  };

  function renderInitiativeCard(item) {
    const isLegacy = item.relationship === "Legacy / concluded";
    const relClass = isLegacy ? "badge badge-legacy" : "badge badge-rel";
    const proof = item.impact && item.impact.length ? `${item.impact[0].metric} — ${item.impact[0].label}` : item.year;

    const extHtml = item.externalUrl
      ? `<a class="init-ext-pill" href="${item.externalUrl}" target="_blank" rel="noopener noreferrer">${formatDomain(item.externalUrl)} &#8599;</a>`
      : `<span style="font-size:0.78rem; color:var(--ink-muted);">TYCIA Profile</span>`;

    const fitClass = item.imageFit === "contain" ? "init-thumb--contain" : "";
    const sdgList = INITIATIVE_SDGS[item.id] || [17];
    const sdgHtml = sdgList.map((num) => {
      const g = SDG_META[num];
      if (!g) return "";
      return `
        <a class="sdg-square-card" href="https://sdgs.un.org/goals/goal${num}" target="_blank" rel="noopener noreferrer" style="--sdg-color:${g.color};" title="UN SDG ${num}: ${g.title}">
          <div class="sdg-square-head">
            <span class="sdg-num">${num}</span>
            <span class="sdg-short">${g.title}</span>
          </div>
          <div class="sdg-symbol" aria-hidden="true">${g.icon}</div>
        </a>
      `;
    }).join("");

    return `
      <article class="init-card">
        <div class="init-thumb ${fitClass}">
          <img src="${item.image}" alt="${item.imageAlt}" loading="lazy">
        </div>
        <div class="init-body">
          <div class="init-theme-label">${item.themeLabel}</div>
          <h3><a href="initiative.html?id=${item.id}">${item.name}</a></h3>
          <div class="tag-row">
            <span class="${relClass}">${item.relationship}</span>
            <span class="badge badge-stage">${item.stage}</span>
            <span class="badge badge-geo">${item.geography}</span>
          </div>
          <p class="init-desc">${item.summary}</p>
          <div class="init-meta">
            <div><strong>Proximate Lead(s):</strong> ${item.leaders}</div>
            <div class="init-proof">${proof}</div>
          </div>
        </div>
        <div class="sdg-strip" aria-label="Related UN Sustainable Development Goals">
          ${sdgHtml}
        </div>
        <div class="init-actions">
          <a class="link-arrow" href="initiative.html?id=${item.id}">View profile</a>
          ${extHtml}
        </div>
      </article>
    `;
  }

  window.TYCIA_UI = {
    renderHeader,
    renderFooter,
    renderInitiativeCard,
    formatDomain
  };

  function initScrollEffects() {
    const header = document.getElementById("site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length && "IntersectionObserver" in window) {
      document.documentElement.classList.add("js-ready");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const pageKey = document.body.dataset.page || "home";
    renderHeader(pageKey);
    renderFooter();
    initScrollEffects();
  });
})();
