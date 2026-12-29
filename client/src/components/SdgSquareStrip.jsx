import { SDG_META } from "../data/sdgs";

function SdgSymbol({ num }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (num) {
    case 1:
      return (
        <svg {...props}>
          <circle cx="9" cy="7" r="2" />
          <path d="M5 19v-5a3 3 0 0 1 6 0v5" />
          <circle cx="16.5" cy="9" r="1.6" />
          <path d="M13.5 19v-4a2.5 2.5 0 0 1 5 0v4" />
        </svg>
      );
    case 2:
      return (
        <svg {...props}>
          <path d="M4 13h16a8 8 0 0 1-16 0z" />
          <path d="M8 9c0-1.5 1-2.5 1-4" />
          <path d="M12 9c0-1.5 1-2.5 1-4" />
          <path d="M16 9c0-1.5 1-2.5 1-4" />
        </svg>
      );
    case 3:
      return (
        <svg {...props} strokeWidth="1.9">
          <path d="M3 13h4l2.5-6 4 11 2.5-5H21" />
          <path d="M17.5 6.5a2.5 2.5 0 0 1 3.5 3.5L17.5 13.5 14 10a2.5 2.5 0 0 1 3.5-3.5z" />
        </svg>
      );
    case 4:
      return (
        <svg {...props}>
          <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H12v16H4.5A2.5 2.5 0 0 1 2 17.5z" />
          <path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H12v16h7.5a2.5 2.5 0 0 0 2.5-2.5z" />
        </svg>
      );
    case 5:
      return (
        <svg {...props} strokeWidth="1.9">
          <circle cx="12" cy="9" r="4.5" />
          <path d="M12 13.5V21" />
          <path d="M9 18h6" />
          <path d="M10 8.2h4M10 10.2h4" />
        </svg>
      );
    case 8:
      return (
        <svg {...props} strokeWidth="1.9">
          <path d="M4 20h16" />
          <path d="M6 20v-5" />
          <path d="M11 20v-8" />
          <path d="M16 20v-11" />
          <path d="M5 12l5-4 4 2 5-5" />
          <path d="M15 5h4v4" />
        </svg>
      );
    case 9:
      return (
        <svg {...props}>
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
          <path d="M12 12l8-4.5" />
          <path d="M12 12v9" />
          <path d="M12 12L4 7.5" />
        </svg>
      );
    case 10:
      return (
        <svg {...props} strokeWidth="1.9">
          <circle cx="12" cy="12" r="8" />
          <path d="M8.5 10h7" />
          <path d="M8.5 14h7" />
        </svg>
      );
    case 13:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <path d="M8 14c1.5-3 4.5-4.5 8-4-1 3.5-3.5 5.5-8 4z" />
        </svg>
      );
    case 16:
      return (
        <svg {...props}>
          <path d="M12 4v15" />
          <path d="M7 19h10" />
          <path d="M5 8h14" />
          <path d="M5 8l-2 5h4z" />
          <path d="M19 8l-2 5h4z" />
        </svg>
      );
    case 17:
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="3.5" />
          <circle cx="8.5" cy="14.5" r="3.5" />
          <circle cx="15.5" cy="14.5" r="3.5" />
        </svg>
      );
  }
}

export default function SdgSquareStrip({ sdgs = [] }) {
  return (
    <div className="sdg-strip" aria-label="Related UN Sustainable Development Goals">
      {sdgs.map((num) => {
        const g = SDG_META[num];
        if (!g) return null;
        return (
          <a
            key={num}
            className="sdg-square-card"
            href={`https://sdgs.un.org/goals/goal${num}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ "--sdg-color": g.color }}
            title={`UN SDG ${num}: ${g.title}`}
          >
            <div className="sdg-square-head">
              <span className="sdg-num">{num}</span>
              <span className="sdg-short">{g.title}</span>
            </div>
            <div className="sdg-symbol" aria-hidden="true">
              <SdgSymbol num={num} />
            </div>
          </a>
        );
      })}
    </div>
  );
}
