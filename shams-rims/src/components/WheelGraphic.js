import { useId } from "react";

// Vector alloy wheel in the brand colors. `spin` rotates it; `caliper` adds a
// static red brake caliper behind the spokes.
export default function WheelGraphic({ className = "", spin = false, caliper = false, spokes = 5 }) {
  const id = `w${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const angles = Array.from({ length: spokes }, (_, i) => (360 / spokes) * i);
  const chrome = `url(#${id}-chrome)`;
  const red = `url(#${id}-red)`;

  return (
    <svg
      className={`wheel${spin ? " wheel--spin" : ""}${className ? ` ${className}` : ""}`}
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-chrome`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.4" stopColor="#8e9097" />
          <stop offset="0.55" stopColor="#e4e5e8" />
          <stop offset="1" stopColor="#45474d" />
        </linearGradient>
        <linearGradient id={`${id}-red`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#ff5a5f" />
          <stop offset="0.55" stopColor="#e31b23" />
          <stop offset="1" stopColor="#9c0c12" />
        </linearGradient>
        <radialGradient id={`${id}-barrel`}>
          <stop offset="0.3" stopColor="#1d1d23" />
          <stop offset="1" stopColor="#050507" />
        </radialGradient>
      </defs>

      <g className="wheel-rotor">
        <circle cx="100" cy="100" r="92" fill="#141418" />
        <circle cx="100" cy="100" r="92" fill="none" stroke="#2a2a31" strokeWidth="14" />
        <circle
          cx="100"
          cy="100"
          r="95"
          fill="none"
          stroke="#3b3c44"
          strokeWidth="6"
          strokeDasharray="5 7"
        />
        <circle cx="100" cy="100" r="77" fill={`url(#${id}-barrel)`} />
      </g>

      {caliper && (
        <path
          className="wheel-caliper"
          d="M41.1 134 A68 68 0 0 1 41.1 66 L60.2 77 A46 46 0 0 0 60.2 123 Z"
          fill={red}
          stroke="#b5121a"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      )}

      <g className="wheel-rotor">
        <circle cx="100" cy="100" r="77" fill="none" stroke={chrome} strokeWidth="5" />
        {angles.map((a) => (
          <path
            key={`s${a}`}
            d="M93 80 L84 29 Q100 22 116 29 L107 80 Z"
            fill={red}
            transform={`rotate(${a} 100 100)`}
          />
        ))}
        <circle cx="100" cy="100" r="23" fill="#141418" stroke={chrome} strokeWidth="3" />
        {angles.map((a) => (
          <circle
            key={`l${a}`}
            cx="100"
            cy="87"
            r="3.2"
            fill="#d4d5d9"
            transform={`rotate(${a + 180 / spokes} 100 100)`}
          />
        ))}
        <circle cx="100" cy="100" r="7.5" fill={red} />
      </g>
    </svg>
  );
}
