// Endless horizontal ticker. The second copy is decorative only.
export default function Marquee({ items, reverse = false, outline = false, className = "" }) {
  const renderRow = (hidden) => (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((text) => (
        <span className="marquee-item" key={text}>
          {text}
          <i className="fa-solid fa-star-of-life marquee-sep" aria-hidden="true"></i>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee${reverse ? " marquee--reverse" : ""}${outline ? " marquee--outline" : ""}${className ? ` ${className}` : ""}`}
    >
      <div className="marquee-track">
        {renderRow(false)}
        {renderRow(true)}
      </div>
    </div>
  );
}
