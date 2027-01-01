import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LocomotiveScroll from "locomotive-scroll";
import { TYCIA_DATA } from "../data/tyciaData";

gsap.registerPlugin(ScrollTrigger);

function HumaanCard({ person, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(person)}
      className="humaan-card group relative w-full text-left rounded-[28px] overflow-hidden bg-[#eef1f4] aspect-[4/5] shadow-[0_2px_14px_rgba(0,0,0,0.05)] focus:outline-none cursor-pointer"
    >
      <img
        src={person.image}
        alt={person.name}
        loading="lazy"
        decoding="async"
        style={person.imagePosition ? { objectPosition: person.imagePosition } : undefined}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/assets/img/avatar-placeholder.svg";
        }}
        className="w-full h-full object-cover"
      />

      {/* Humaan-style floating bottom pill: FIRST NAME ONLY + Designation */}
      <div className="absolute inset-x-3 bottom-3 flex justify-center">
        <div className="inline-flex items-center gap-2 max-w-full rounded-full bg-white/95 backdrop-blur-xs p-1 pr-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.12)]">
          <span className="shrink-0 rounded-full bg-[#810831] px-3 py-1 text-xs font-semibold text-white tracking-tight">
            {person.name}
          </span>
          <span className="truncate text-xs font-medium text-[#1d1d1f]">
            {person.role}
          </span>
        </div>
      </div>
    </button>
  );
}

function HumaanStaggeredGrid({ items, cols = 4, onSelect }) {
  const columns = useMemo(() => {
    const buckets = Array.from({ length: cols }, () => []);
    items.forEach((item, idx) => {
      buckets[idx % cols].push(item);
    });
    return buckets;
  }, [items, cols]);

  const gridColsClass =
    cols === 3
      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start mt-10"
      : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start mt-10";

  return (
    <div className={`humaan-parallax-grid ${gridColsClass}`}>
      {columns.map((colItems, colIdx) => {
        const isOffset = colIdx % 2 === 1;
        return (
          <div
            key={colIdx}
            className={`flex flex-col gap-5 ${
              isOffset ? "humaan-col-offset lg:mt-16" : "humaan-col-base"
            }`}
          >
            {colItems.map((person) => (
              <HumaanCard key={person.name} person={person} onSelect={onSelect} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function LinkedinIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function PeoplePage() {
  const { people } = TYCIA_DATA;
  const [selectedPerson, setSelectedPerson] = useState(null);
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = "People — Team, Leaders & Advisors | TYCIA Foundation";
  }, []);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const prevScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    const locomotiveScroll = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
      },
      scrollCallback: () => {
        ScrollTrigger.update();
      },
    });

    return () => {
      locomotiveScroll.destroy();
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
    };
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Humaan-style reveal for hero breadcrumb, heading & lead
      const heroTexts = root.querySelectorAll(".people-hero-reveal");
      if (heroTexts.length) {
        gsap.fromTo(
          heroTexts,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
          }
        );
      }

      const sectionHeadings = gsap.utils.toArray(".people-section-reveal", root);
      sectionHeadings.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    });

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const grids = gsap.utils.toArray(".humaan-parallax-grid", root);
        grids.forEach((grid) => {
          const offsetCols = grid.querySelectorAll(".humaan-col-offset");
          const baseCols = grid.querySelectorAll(".humaan-col-base");

          if (offsetCols.length) {
            gsap.fromTo(
              offsetCols,
              { y: 48 },
              {
                y: -48,
                ease: "none",
                scrollTrigger: {
                  trigger: grid,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          }

          if (baseCols.length) {
            gsap.fromTo(
              baseCols,
              { y: -18 },
              {
                y: 18,
                ease: "none",
                scrollTrigger: {
                  trigger: grid,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          }
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef}>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb people-hero-reveal">
            <Link to="/">Home</Link> / <span>People</span>
          </div>
          <h1 className="people-hero-reveal">
            <span className="accent">The people behind TYCIA.</span>{" "}
            <span className="muted">Change lasts when led by people closest to the issue.</span>
          </h1>
          <p className="lead people-hero-reveal">
            The builders keeping the organisation moving, the changemakers leading initiatives from
            lived experience, and the advisors bringing institutional wisdom. Click any portrait to
            read their story.
          </p>
        </div>
      </section>

      {/* Group 1: The Team */}
      <section className="section">
        <div className="container">
          <div className="section-header-stack people-section-reveal">
            <h2>
              <span className="accent">The team.</span>{" "}
              <span className="muted">
                The people who build, manage, experiment, solve problems and keep TYCIA moving.
              </span>
            </h2>
          </div>

          <HumaanStaggeredGrid items={people.team} cols={4} onSelect={setSelectedPerson} />

          {people.fieldTeamNote && (
            <div className="mt-16 rounded-[22px] bg-[#f5f5f7] border border-black/8 p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <span className="inline-block rounded-full bg-[#810831] text-white text-xs font-semibold px-3.5 py-1 mb-3">
                  {people.fieldTeamNote.title}
                </span>
                <p className="text-sm md:text-base text-[#424245] leading-relaxed m-0">
                  {people.fieldTeamNote.bio}
                </p>
              </div>
              <Link
                to="/careers"
                className="shrink-0 inline-flex items-center justify-center rounded-full bg-[#1d1d1f] text-white text-sm font-semibold px-6 py-3 hover:bg-[#810831] transition-colors"
              >
                Join our team &rarr;
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Group 2: Leaders Building Initiatives */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header-stack people-section-reveal">
            <h2>
              <span className="accent">Leaders building initiatives.</span>{" "}
              <span className="muted">
                Changemakers in their own right—rooted in lived experience and local knowledge.
              </span>
            </h2>
          </div>

          <HumaanStaggeredGrid items={people.leaders} cols={4} onSelect={setSelectedPerson} />
        </div>
      </section>

      {/* Group 3: Advisors */}
      <section className="section">
        <div className="container">
          <div className="section-header-stack people-section-reveal">
            <h2>
              <span className="accent">Advisors.</span>{" "}
              <span className="muted">
                Experience, perspective and institutional wisdom behind the organisation.
              </span>
            </h2>
          </div>

          <HumaanStaggeredGrid items={people.advisors} cols={3} onSelect={setSelectedPerson} />
        </div>
      </section>

      {/* Bio Detail Modal */}
      {selectedPerson && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedPerson(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-[24px] max-w-lg w-full overflow-hidden shadow-2xl border border-black/8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 p-6 pb-4 border-b border-black/8">
              <img
                src={selectedPerson.image}
                alt={selectedPerson.name}
                style={
                  selectedPerson.imagePosition
                    ? { objectPosition: selectedPerson.imagePosition }
                    : undefined
                }
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/assets/img/avatar-placeholder.svg";
                }}
                className="w-16 h-16 rounded-full object-cover bg-[#f5f5f7] shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-bold text-[#1d1d1f] m-0">{selectedPerson.name}</h3>
                <p className="text-sm font-medium text-[#810831] mt-0.5 mb-0">
                  {selectedPerson.role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPerson(null)}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-[#f5f5f7] hover:bg-black/10 flex items-center justify-center text-lg text-[#1d1d1f] cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm md:text-[15px] text-[#424245] leading-relaxed m-0">
                {selectedPerson.bio}
              </p>
              {selectedPerson.linkedin && (
                <div>
                  <a
                    href={selectedPerson.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] text-white text-xs font-semibold px-4 py-2 hover:bg-[#810831] transition-colors"
                  >
                    <LinkedinIcon />
                    <span>View LinkedIn</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
