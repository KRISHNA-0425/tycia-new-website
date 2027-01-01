import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LocomotiveScroll from "locomotive-scroll";
import Header from "./Header";
import Footer from "./Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Layout() {
  const { pathname, search, hash } = useLocation();
  const locoRef = useRef(null);
  const progressRef = useRef(null);
  const prevPathRef = useRef(null);

  // Initialize Locomotive Scroll once globally for smooth momentum scrolling across all pages
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const prevBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    const loco = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.09,
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      },
      scrollCallback: () => {
        ScrollTrigger.update();
      },
    });
    locoRef.current = loco;

    // Subtle GPU-composited scroll progress bar
    const progressEl = progressRef.current;
    let progressTween = null;
    if (progressEl) {
      gsap.set(progressEl, { scaleX: 0, transformOrigin: "left center" });
      progressTween = gsap.to(progressEl, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
        },
      });
    }

    return () => {
      if (progressTween) {
        progressTween.scrollTrigger?.kill();
        progressTween.kill();
      }
      loco.destroy();
      locoRef.current = null;
      document.documentElement.style.scrollBehavior = prevBehavior;
    };
  }, []);

  // Route change: scroll to top (or hash target) + trigger site-wide reveal animations
  useEffect(() => {
    const isSamePortfolioPath =
      prevPathRef.current === pathname && pathname.startsWith("/portfolio");
    prevPathRef.current = pathname;

    // Skip scroll-to-top and reveal replay when only filter query params change on /portfolio
    if (isSamePortfolioPath && !hash) {
      const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 100);
      return () => clearTimeout(refreshId);
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        setTimeout(() => {
          if (locoRef.current?.scrollTo) {
            locoRef.current.scrollTo(target, { offset: -90 });
          } else {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }, 80);
      }
    } else if (locoRef.current?.scrollTo) {
      locoRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    // Legacy CSS reveal class observer
    const reveals = document.querySelectorAll(".reveal");
    let io = null;
    if (reveals.length && "IntersectionObserver" in window) {
      document.documentElement.classList.add("js-ready");
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    }

    // Site-wide GSAP entrance choreography (respects reduced motion)
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx = null;
    let refreshTimer = 0;

    if (!prefersReduced) {
      ctx = gsap.context(() => {
        // Subpage hero headline + lead smooth entrance
        const pageHeroEls = gsap.utils.toArray(
          ".page-hero .breadcrumb, .page-hero h1, .page-hero .lead, .page-hero .btn-group"
        );
        if (pageHeroEls.length) {
          gsap.fromTo(
            pageHeroEls,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.07,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }

        // Scroll-triggered staggered card groups across all pages
        const staggerContainers = gsap.utils.toArray(
          ".ngo-kpi-grid, .ngo-voices-grid, .ngo-pillar-grid, .ngo-phase-grid, .ngo-logo-grid, .cards-grid, .cards-grid-2, .ngo-dual-cta-grid"
        );
        staggerContainers.forEach((container) => {
          const cards = container.children;
          if (!cards || cards.length === 0) return;
          gsap.fromTo(
            cards,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.06,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: container,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      });

      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    }

    return () => {
      clearTimeout(refreshTimer);
      if (io) io.disconnect();
      if (ctx) ctx.revert();
    };
  }, [pathname, search, hash]);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>
      <Header />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
