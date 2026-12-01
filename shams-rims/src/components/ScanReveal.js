import { useInView } from "../utils/hooks";

// Reveals an image left-to-right behind a glowing scan line.
export default function ScanReveal({ src, alt, className = "" }) {
  const [ref, inView] = useInView({ threshold: 0.35 });
  return (
    <figure ref={ref} className={`scan${inView ? " is-active" : ""}${className ? ` ${className}` : ""}`}>
      <img src={src} alt={alt} loading="lazy" />
      <span className="scan-line" aria-hidden="true" />
      <span className="scan-corner scan-corner--tl" aria-hidden="true" />
      <span className="scan-corner scan-corner--br" aria-hidden="true" />
    </figure>
  );
}
