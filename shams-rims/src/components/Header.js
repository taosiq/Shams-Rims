import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { business } from "../data/site";
import WheelGraphic from "./WheelGraphic";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Solid background once scrolled; hide while scrolling down, show on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 30);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 320);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const headerClass = [
    "site-header",
    scrolled && "is-scrolled",
    hidden && !open && "is-hidden",
    open && "is-open",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClass}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label={`${business.name} — home`}>
            <WheelGraphic className="brand-mark" caliper />
            <span className="brand-text">
              <span className="brand-name">SHAMS</span>
              <span className="brand-sub">Mobile Wheel Repair</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Main">
            <ul>
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end} className="nav-link">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a href={business.phoneHref} className="header-phone">
              <i className="fa-solid fa-phone" aria-hidden="true"></i>
              <span>{business.phoneDisplay}</span>
            </a>
            <Link to="/contact" className="btn btn-primary btn-sm header-cta">
              Free quote
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} inert={!open}>
        <nav aria-label="Mobile">
          <ul>
            {links.map((l, i) => (
              <li key={l.to} style={{ "--i": i }}>
                <NavLink to={l.to} end={l.end}>
                  <span className="mm-num">0{i + 1}</span>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu-foot">
          <a href={business.phoneHref} className="btn btn-primary">
            <i className="fa-solid fa-phone" aria-hidden="true"></i> {business.phoneDisplay}
          </a>
          <a href={`mailto:${business.email}`} className="mm-email">
            {business.email}
          </a>
          <p className="mm-tag">{business.tagline}</p>
        </div>
      </div>
    </>
  );
}
