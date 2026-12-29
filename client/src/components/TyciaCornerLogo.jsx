export default function TyciaCornerLogo({ size = "md" }) {
  const cls = size === "sm" ? "tycia-corner-logo tycia-corner-logo--sm" : "tycia-corner-logo";
  return (
    <span className={cls} aria-hidden="true">
      <img src="/assets/logos/tycia-corner-logo.svg" alt="" />
    </span>
  );
}
