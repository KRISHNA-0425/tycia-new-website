import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getJobOptions, getPublicJobs, resolveImageUrl } from "../utils/careersApi";

const PAGE_SIZE = 10;

const DEMO_JOBS = [
  {
    _id: "demo-1",
    title: "Program Lead – Youth Livelihoods & Entrepreneurship",
    location: "New Delhi, India",
    workMode: "Hybrid",
    employmentType: "Full-time",
    googleFormUrl: "https://forms.gle/tyciaProgramLead2026",
    description:
      "<p><strong>About the Role:</strong> Lead and scale youth entrepreneurship and community livelihood initiatives across North India.</p><ul><li>Design program strategy, partner coordination, and outcome tracking.</li><li>Collaborate with local institutions, mentors, and grassroots entrepreneurs.</li></ul>",
  },
  {
    _id: "demo-2",
    title: "Research & Impact Analyst",
    location: "Bangalore, Karnataka, India",
    workMode: "Remote",
    employmentType: "Full-time",
    googleFormUrl: "https://forms.gle/tyciaResearchAnalyst2026",
    description:
      "<p><strong>Role Overview:</strong> Conduct quantitative and qualitative evaluations across TYCIA's incubation cohorts.</p><ul><li>Build impact monitoring frameworks and synthesize field learnings.</li><li>Draft quarterly learning briefs for institutional partners.</li></ul>",
  },
  {
    _id: "demo-3",
    title: "Communications & Storytelling Intern",
    location: "Mumbai, Maharashtra, India",
    workMode: "Hybrid",
    employmentType: "Internship",
    googleFormUrl: "https://forms.gle/tyciaCommsIntern2026",
    description:
      "<p>Join our communications team for a <strong>3-month paid internship</strong> crafting founder spotlights, social campaigns, and field dispatches.</p><ul><li>Strong writing and visual storytelling skills required.</li><li>Work directly with proximate leaders across initiatives.</li></ul>",
  },
  {
    _id: "demo-4",
    title: "Partnerships & Fundraising Consultant",
    location: "New Delhi, India",
    workMode: "In Office",
    employmentType: "Consultant",
    googleFormUrl: "https://forms.gle/tyciaConsultant2026",
    description:
      "<p><strong>Engagement:</strong> Advisory role supporting institutional fundraising, grant proposals, and CSR partnerships.</p>",
  },
  {
    _id: "demo-5",
    title: "Community Operations Coordinator",
    location: "Lucknow, Uttar Pradesh, India",
    workMode: "In Office",
    employmentType: "Part-time",
    googleFormUrl: "https://forms.gle/tyciaCommunityOps2026",
    description:
      "<p>Coordinate local workshops, mentor office hours, and cohort check-ins for grassroots founders.</p>",
  },
  {
    _id: "demo-6",
    title: "Full-Stack Web Developer (Digital Initiatives)",
    location: "Remote",
    workMode: "Remote",
    employmentType: "Contract",
    googleFormUrl: "https://forms.gle/tyciaWebDev2026",
    description:
      "<p><strong>Contract (4 months):</strong> Build and maintain internal portals and public web tools using React, Node.js, and MongoDB.</p>",
  },
];

function TyciaCircleEmblem() {
  const outerDots = useMemo(() => {
    const items = [];
    const count = 48;
    const radius = 128;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const x = 150 + Math.cos(angle) * radius;
      const y = 150 + Math.sin(angle) * radius;
      const isWarm = i % 8 === 0;
      items.push({ x, y, isWarm, key: `dot-${i}` });
    }
    return items;
  }, []);

  return (
    <div className="relative w-[260px] h-[260px] md:w-[300px] md:h-[300px] mx-auto flex items-center justify-center select-none">
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full"
        aria-hidden="true"
      >
        {outerDots.map((d) => (
          <circle
            key={d.key}
            cx={d.x}
            cy={d.y}
            r={d.isWarm ? 3.8 : 3}
            fill={d.isWarm ? "#b64400" : "#810831"}
            opacity={d.isWarm ? 0.92 : 0.78}
          />
        ))}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-black/5 flex items-center justify-center p-6">
          <img
            src="/assets/logos/TYCIA logo-Black.png"
            alt="TYCIA Foundation"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

function MapPinIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0 text-[#6e6e73]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

function FilterAccordion({ title, open, onToggle, children }) {
  return (
    <div className="border-t border-black/10 pt-5 pb-4">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left text-[15px] font-bold text-[#1d1d1f] cursor-pointer"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-lg font-normal leading-none select-none text-[#810831]">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && <div className="mt-4 space-y-3.5">{children}</div>}
    </div>
  );
}

export default function CareersPage() {
  const [jobs, setJobs] = useState([]);
  const [options, setOptions] = useState({
    workModes: ["Hybrid", "Remote", "In Office"],
    employmentTypes: [
      "Internship",
      "Part-time",
      "Full-time",
      "Contract",
      "Consultant",
    ],
  });

  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [sidebarSearch, setSidebarSearch] = useState("");

  const [selectedWorkModes, setSelectedWorkModes] = useState([]);
  const [selectedEmploymentTypes, setSelectedEmploymentTypes] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);

  const [openGroups, setOpenGroups] = useState({
    workMode: true,
    employmentType: true,
    location: true,
  });

  const [expandedJobId, setExpandedJobId] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Careers — TYCIA Foundation";
  }, []);

  useEffect(() => {
    getJobOptions()
      .then((data) => {
        if (data?.workModes && data?.employmentTypes) setOptions(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError("");
    getPublicJobs()
      .then((data) => {
        if (mounted) {
          const list = data.jobs || [];
          setJobs(list.length > 0 ? list : DEMO_JOBS);
        }
      })
      .catch(() => {
        if (mounted) setJobs(DEMO_JOBS);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const availableLocations = useMemo(() => {
    const set = new Set();
    jobs.forEach((j) => {
      if (j.location?.trim()) set.add(j.location.trim());
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    return jobs.filter((job) => {
      if (
        selectedWorkModes.length > 0 &&
        !selectedWorkModes.includes(job.workMode)
      ) {
        return false;
      }
      if (
        selectedEmploymentTypes.length > 0 &&
        !selectedEmploymentTypes.includes(job.employmentType)
      ) {
        return false;
      }
      if (
        selectedLocations.length > 0 &&
        !selectedLocations.includes(job.location?.trim())
      ) {
        return false;
      }
      if (q) {
        const hay = `${job.title} ${job.location} ${job.workMode} ${job.employmentType} ${job.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    jobs,
    appliedSearch,
    selectedWorkModes,
    selectedEmploymentTypes,
    selectedLocations,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedJobs = filteredJobs.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const toggleItem = (setter, value) => {
    setPage(1);
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput);
  };

  const clearAllFilters = () => {
    setSearchInput("");
    setAppliedSearch("");
    setSidebarSearch("");
    setSelectedWorkModes([]);
    setSelectedEmploymentTypes([]);
    setSelectedLocations([]);
    setPage(1);
  };

  const hasActiveFilters =
    appliedSearch ||
    selectedWorkModes.length > 0 ||
    selectedEmploymentTypes.length > 0 ||
    selectedLocations.length > 0;

  const sidebarQuery = sidebarSearch.trim().toLowerCase();
  const visibleWorkModes = options.workModes.filter((m) =>
    m.toLowerCase().includes(sidebarQuery)
  );
  const visibleEmploymentTypes = options.employmentTypes.filter((t) =>
    t.toLowerCase().includes(sidebarQuery)
  );
  const visibleLocations = availableLocations.filter((l) =>
    l.toLowerCase().includes(sidebarQuery)
  );

  return (
    <div className="bg-white text-[#1d1d1f] min-h-screen">
      {/* Hero Banner matched to TYCIA editorial theme */}
      <section className="relative bg-[#fbf8f1] border-b border-black/8 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-14 md:py-20 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-[58%]">
            <div className="breadcrumb mb-3">
              <Link to="/">Home</Link> / <span>Careers</span>
            </div>
            <span className="ngo-eyebrow ngo-mono-label">Join The Mission &middot; Open Roles</span>
            <h1 className="font-editorial text-4xl md:text-5xl font-medium tracking-tight mb-4">
              <span className="text-[#810831] italic">Open Roles.</span>{" "}
              <span className="text-[#6e6e73]">Build with TYCIA.</span>
            </h1>
            <p className="text-base md:text-lg text-[#424245] leading-relaxed max-w-xl mb-8">
              We are looking for dynamic individuals eager to turn concern into
              action across TYCIA Foundation and our growing initiatives.
            </p>

            <form
              onSubmit={handleHeroSearch}
              className="flex items-center bg-white border border-black/10 rounded-full px-5 h-12 md:h-14 max-w-xl shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
            >
              <input
                type="text"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (!e.target.value) {
                    setAppliedSearch("");
                    setPage(1);
                  }
                }}
                placeholder="What are you looking for?"
                className="w-full bg-transparent text-sm md:text-base text-[#1d1d1f] placeholder-[#6e6e73] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search open roles"
                className="p-2 text-[#810831] hover:opacity-75 cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>
            </form>
          </div>

          <div className="w-full md:w-[42%] flex justify-center">
            <TyciaCircleEmblem />
          </div>
        </div>
        <svg className="ngo-hero-curve" viewBox="0 0 1440 36" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,0 C360,36 1080,36 1440,0 L1440,36 L0,36 Z" fill="#ffffff" />
        </svg>
      </section>

      {/* Main Content Split */}
      <section id="open-roles" className="max-w-[1200px] mx-auto flex flex-col md:flex-row">
        {/* Left Sidebar */}
        <aside className="hidden md:block w-full md:w-[290px] lg:w-[310px] shrink-0 bg-[#f5f5f7] px-7 pt-10 pb-40 md:rounded-br-[200px]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-[#1d1d1f]">Filter By</h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-semibold text-[#810831] underline hover:opacity-75 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Sidebar Live Filter Search */}
          <div className="relative mb-6">
            <input
              type="text"
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              placeholder="Search filters"
              className="w-full rounded-full border border-black/15 bg-white pl-4 pr-9 py-2 text-sm text-[#1d1d1f] placeholder-[#6e6e73] focus:outline-none focus:border-[#810831]"
            />
            <svg
              className="w-4 h-4 text-[#6e6e73] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>

          {/* Work Mode Filter */}
          <FilterAccordion
            title="Work Mode"
            open={openGroups.workMode}
            onToggle={() =>
              setOpenGroups((g) => ({ ...g, workMode: !g.workMode }))
            }
          >
            {visibleWorkModes.map((mode) => (
              <label
                key={mode}
                className="flex items-center gap-3 text-sm text-[#1d1d1f] cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={selectedWorkModes.includes(mode)}
                  onChange={() => toggleItem(setSelectedWorkModes, mode)}
                  className="w-4 h-4 rounded-[4px] border-2 border-[#1d1d1f] accent-[#810831] cursor-pointer"
                />
                <span>{mode}</span>
              </label>
            ))}
          </FilterAccordion>

          {/* Employment Type Filter */}
          <FilterAccordion
            title="Employment Type"
            open={openGroups.employmentType}
            onToggle={() =>
              setOpenGroups((g) => ({
                ...g,
                employmentType: !g.employmentType,
              }))
            }
          >
            {visibleEmploymentTypes.map((type) => (
              <label
                key={type}
                className="flex items-center gap-3 text-sm text-[#1d1d1f] cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={selectedEmploymentTypes.includes(type)}
                  onChange={() => toggleItem(setSelectedEmploymentTypes, type)}
                  className="w-4 h-4 rounded-[4px] border-2 border-[#1d1d1f] accent-[#810831] cursor-pointer"
                />
                <span>{type}</span>
              </label>
            ))}
          </FilterAccordion>

          {/* Locations Filter */}
          {visibleLocations.length > 0 && (
            <FilterAccordion
              title="Locations"
              open={openGroups.location}
              onToggle={() =>
                setOpenGroups((g) => ({ ...g, location: !g.location }))
              }
            >
              {visibleLocations.map((loc) => (
                <label
                  key={loc}
                  className="flex items-center gap-3 text-sm text-[#1d1d1f] cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={selectedLocations.includes(loc)}
                    onChange={() => toggleItem(setSelectedLocations, loc)}
                    className="w-4 h-4 rounded-[4px] border-2 border-[#1d1d1f] accent-[#810831] cursor-pointer"
                  />
                  <span>{loc}</span>
                </label>
              ))}
            </FilterAccordion>
          )}
        </aside>

        {/* Right Job Listings Panel */}
        <div className="flex-1 bg-white px-6 md:px-12 py-10">
          {/* Quick Dropdowns Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-black/8">
            <p className="text-sm text-[#6e6e73]">
              Showing{" "}
              <span className="font-semibold text-[#1d1d1f]">
                {filteredJobs.length}
              </span>{" "}
              open {filteredJobs.length === 1 ? "role" : "roles"}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filter by Work Mode"
                value={selectedWorkModes[0] || ""}
                onChange={(e) => {
                  setPage(1);
                  setSelectedWorkModes(e.target.value ? [e.target.value] : []);
                }}
                className="px-3.5 py-2 rounded-full border border-black/15 text-sm bg-white text-[#1d1d1f] focus:outline-none focus:border-[#810831]"
              >
                <option value="">Work Mode: All</option>
                {options.workModes.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by Employment Type"
                value={selectedEmploymentTypes[0] || ""}
                onChange={(e) => {
                  setPage(1);
                  setSelectedEmploymentTypes(
                    e.target.value ? [e.target.value] : []
                  );
                }}
                className="px-3.5 py-2 rounded-full border border-black/15 text-sm bg-white text-[#1d1d1f] focus:outline-none focus:border-[#810831]"
              >
                <option value="">Employment Type: All</option>
                {options.employmentTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <div className="my-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
              {error}
            </div>
          )}

          {loading ? (
            <div className="py-16 text-center text-sm text-[#6e6e73]">
              Loading open roles...
            </div>
          ) : paginatedJobs.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-medium text-[#1d1d1f] mb-2">
                No matching roles found
              </p>
              <p className="text-sm text-[#6e6e73] mb-5">
                Try adjusting your search or clearing the active filters.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-5 py-2 rounded-full bg-[#810831] text-white text-sm font-semibold border-2 border-[#810831] hover:bg-white hover:text-[#810831] transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          ) : (
            <div>
              {paginatedJobs.map((job) => {
                const isExpanded = expandedJobId === job._id;
                return (
                  <div
                    key={job._id}
                    className="border-b border-black/8 py-7 md:py-9"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedJobId(isExpanded ? null : job._id)
                      }
                      aria-expanded={isExpanded}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg md:text-[21px] font-bold text-[#1d1d1f] group-hover:text-[#810831] transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-sm text-[#6e6e73] mt-1">
                          {job.employmentType} · {job.workMode}
                        </p>
                      </div>

                      <div className="flex items-center gap-6 shrink-0">
                        {job.location && (
                          <div className="hidden sm:flex items-center gap-1.5 text-sm text-[#6e6e73]">
                            <MapPinIcon />
                            <span>{job.location}</span>
                          </div>
                        )}
                        <span className="w-8 h-8 rounded-full border-2 border-[#1d1d1f] flex items-center justify-center text-lg font-medium text-[#1d1d1f] leading-none select-none group-hover:border-[#810831] group-hover:bg-[#810831] group-hover:text-white transition-colors">
                          {isExpanded ? "−" : "+"}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-black/6 space-y-6">
                        {job.location && (
                          <div className="flex sm:hidden items-center gap-1.5 text-sm text-[#6e6e73]">
                            <MapPinIcon />
                            <span>{job.location}</span>
                          </div>
                        )}

                        <div
                          className="text-[15px] text-[#424245] leading-relaxed space-y-3 [&_a]:text-[#810831] [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
                          dangerouslySetInnerHTML={{ __html: job.description }}
                        />

                        {job.images?.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                            {job.images.map((img, idx) => (
                              <img
                                key={img._id || idx}
                                src={resolveImageUrl(img.url)}
                                alt={img.alt || job.title}
                                className="w-full h-44 object-cover rounded-[14px] border border-black/8"
                              />
                            ))}
                          </div>
                        )}

                        <div className="pt-2">
                          <a
                            href={job.googleFormUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#810831] text-white text-sm font-semibold border-2 border-[#810831] hover:bg-white hover:text-[#810831] transition-colors"
                          >
                            Apply Now
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Pagination */}
              <div className="flex items-center justify-center gap-5 pt-10">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setExpandedJobId(null);
                    setPage((p) => Math.max(1, p - 1));
                  }}
                  aria-label="Previous page"
                  className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-base transition-colors ${
                    safePage <= 1
                      ? "border-black/10 text-black/25 bg-white cursor-not-allowed"
                      : "border-[#810831] bg-[#810831] text-white hover:bg-white hover:text-[#810831] cursor-pointer"
                  }`}
                >
                  ‹
                </button>
                <span className="text-sm font-semibold text-[#6e6e73] tabular-nums">
                  {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setExpandedJobId(null);
                    setPage((p) => Math.min(totalPages, p + 1));
                  }}
                  aria-label="Next page"
                  className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-base transition-colors ${
                    safePage >= totalPages
                      ? "border-black/10 text-black/25 bg-white cursor-not-allowed"
                      : "border-[#810831] bg-[#810831] text-white hover:bg-white hover:text-[#810831] cursor-pointer"
                  }`}
                >
                  ›
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
