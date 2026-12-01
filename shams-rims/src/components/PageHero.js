import { Link } from "react-router-dom";
import SpeedStripes from "./SpeedStripes";

export default function PageHero({ crumb, title, accent, text, image, bgWord }) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg" style={{ backgroundImage: `url(${image})` }} aria-hidden="true" />
      <div className="page-hero-word" aria-hidden="true">
        {bgWord}
      </div>
      <SpeedStripes className="page-hero-stripes" />
      <div className="container page-hero-inner">
        <nav className="crumbs hero-anim" style={{ "--d": "0.05s" }} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="page-hero-title">
          <span className="line">
            <span style={{ "--d": "0.12s" }}>{title}</span>
          </span>
          {accent && (
            <span className="line">
              <span className="text-red" style={{ "--d": "0.24s" }}>
                {accent}
              </span>
            </span>
          )}
        </h1>
        {text && (
          <p className="page-hero-text hero-anim" style={{ "--d": "0.45s" }}>
            {text}
          </p>
        )}
      </div>
    </section>
  );
}
