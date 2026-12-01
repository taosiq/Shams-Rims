// The slanted red "////" racing stripes from the Shams logo, animated.
export default function SpeedStripes({ className = "", count = 5 }) {
  return (
    <div className={`speed-stripes${className ? ` ${className}` : ""}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ "--i": i }} />
      ))}
    </div>
  );
}
