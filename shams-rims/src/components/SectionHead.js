import Reveal from "./Reveal";

export default function SectionHead({ eyebrow, title, accent, text, align = "left", as: Heading = "h2" }) {
  return (
    <Reveal className={`section-head section-head--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading className="section-title">
        {title} {accent && <em>{accent}</em>}
      </Heading>
      {text && <p className="section-text">{text}</p>}
    </Reveal>
  );
}
