import { Link } from "react-router-dom";
import { INITIATIVE_SDGS } from "../data/sdgs";
import { formatDomain } from "../utils/format";
import SdgSquareStrip from "./SdgSquareStrip";
import TyciaCornerLogo from "./TyciaCornerLogo";

export default function InitiativeCard({ item }) {
  const isLegacy = item.relationship === "Legacy / concluded";
  const relClass = isLegacy ? "badge badge-legacy" : "badge badge-rel";
  const proof =
    item.impact && item.impact.length
      ? `${item.impact[0].metric} — ${item.impact[0].label}`
      : item.year;

  const fitClass = item.imageFit === "contain" ? "init-thumb--contain" : "";
  const sdgList = INITIATIVE_SDGS[item.id] || [17];

  return (
    <article className="init-card">
      <div className={`init-thumb ${fitClass}`}>
        <img src={item.image} alt={item.imageAlt} loading="lazy" />
        <TyciaCornerLogo />
      </div>
      <div className="init-body">
        <div className="init-theme-label">{item.themeLabel}</div>
        <h3>
          <Link to={`/initiative?id=${item.id}`}>{item.name}</Link>
        </h3>
        <div className="tag-row">
          <span className={relClass}>{item.relationship}</span>
          <span className="badge badge-stage">{item.stage}</span>
          <span className="badge badge-geo">{item.geography}</span>
        </div>
        <p className="init-desc">{item.summary}</p>
        <div className="init-meta">
          <div>
            <strong>Proximate Lead(s):</strong> {item.leaders}
          </div>
          <div className="init-proof">{proof}</div>
        </div>
      </div>
      <SdgSquareStrip sdgs={sdgList} />
      <div className="init-actions">
        <Link className="link-arrow" to={`/initiative?id=${item.id}`}>
          View profile
        </Link>
        {item.externalUrl ? (
          <a
            className="init-ext-pill"
            href={item.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {formatDomain(item.externalUrl)} &#8599;
          </a>
        ) : (
          <span className="text-[0.78rem] text-[var(--apple-muted)]">TYCIA Profile</span>
        )}
      </div>
    </article>
  );
}
