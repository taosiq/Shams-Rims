import { Link } from "react-router-dom";
import { business } from "../data/site";
import Reveal from "./Reveal";
import SpeedStripes from "./SpeedStripes";
import WheelGraphic from "./WheelGraphic";

export default function CtaBand({
  title = "Ready to bring your",
  accent = "wheels back?",
  text = "Text us a few photos or give us a call — we'll get back to you with a free, no-pressure quote.",
}) {
  return (
    <section className="cta-band">
      <div className="container">
        <Reveal variant="zoom" className="cta-card">
          <SpeedStripes className="cta-stripes" />
          <WheelGraphic className="cta-wheel" spin caliper />
          <div className="cta-copy">
            <span className="eyebrow">Free quotes · {business.tagline}</span>
            <h2 className="cta-title">
              {title} <em>{accent}</em>
            </h2>
            <p>{text}</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">
                Get a free quote <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
              <a href={business.phoneHref} className="btn btn-ghost">
                <i className="fa-solid fa-phone" aria-hidden="true"></i> {business.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
