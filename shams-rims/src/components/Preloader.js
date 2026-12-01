import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../utils/hooks";
import WheelGraphic from "./WheelGraphic";

const markLoaded = () => document.documentElement.classList.add("is-loaded");

// Short branded intro. Hero entrance animations wait for `html.is-loaded`.
export default function Preloader() {
  const [phase, setPhase] = useState(() => (prefersReducedMotion() ? "done" : "loading"));

  useEffect(() => {
    if (phase === "done") {
      markLoaded();
      return undefined;
    }
    if (phase === "loading") {
      const t = setTimeout(() => setPhase("leaving"), 1150);
      return () => clearTimeout(t);
    }
    markLoaded();
    const t = setTimeout(() => setPhase("done"), 800);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div className={`preloader${phase === "leaving" ? " is-leaving" : ""}`} aria-hidden="true">
      <div className="preloader-inner">
        <WheelGraphic className="preloader-wheel" spin caliper />
        <div className="preloader-brand">
          SHAMS<span>Mobile Wheel Repair</span>
        </div>
        <div className="preloader-bar">
          <span />
        </div>
      </div>
    </div>
  );
}
