import { Link } from "react-router-dom";
import { business, services } from "../data/site";
import { formatRange } from "../utils/hours";
import { useOpenStatus } from "../utils/hooks";
import Marquee from "./Marquee";
import SocialLinks from "./SocialLinks";
import WheelGraphic from "./WheelGraphic";

export default function Footer() {
  const status = useOpenStatus();

  return (
    <footer className="site-footer">
      <Marquee
        outline
        className="footer-marquee"
        items={["Any time", "Any where", "Repair", "Refinish", "Repaint"]}
      />

      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand" aria-label={`${business.name} — home`}>
            <WheelGraphic className="brand-mark" caliper />
            <span className="brand-text">
              <span className="brand-name">SHAMS</span>
              <span className="brand-sub">Mobile Wheel Repair</span>
            </span>
          </Link>
          <p>
            Rim and caliper repair, refinishing and custom painting — at your place or at our Temple
            Hills shop.
          </p>
          <SocialLinks />
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/contact">Contact & quotes</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services#${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col footer-visit">
          <h3>Visit & hours</h3>
          <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer" className="footer-line">
            <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
            <span>
              {business.address.street}
              <br />
              {business.address.city}, {business.address.region} {business.address.zip}
            </span>
          </a>
          <a href={business.phoneHref} className="footer-line">
            <i className="fa-solid fa-phone" aria-hidden="true"></i>
            <span>{business.phoneDisplay}</span>
          </a>
          <a href={`mailto:${business.email}`} className="footer-line">
            <i className="fa-solid fa-envelope" aria-hidden="true"></i>
            <span>{business.email}</span>
          </a>
          <p className={`status-pill${status.open ? " is-open" : ""}`}>
            <span className="status-dot" aria-hidden="true" />
            {status.text}
          </p>
          <ul className="footer-hours">
            {business.hours.map((h) => (
              <li key={h.label} className={h.days.includes(status.day) ? "is-today" : undefined}>
                <span>{h.label}</span>
                <span>{formatRange(h)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
        <p className="footer-tag">{business.tagline}</p>
      </div>
    </footer>
  );
}
