import { useRef } from "react";
import { Link } from "react-router-dom";
import CountUp from "../components/CountUp";
import CtaBand from "../components/CtaBand";
import Gallery from "../components/Gallery";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import ScanReveal from "../components/ScanReveal";
import SectionHead from "../components/SectionHead";
import TiltCard from "../components/TiltCard";
import WheelGraphic from "../components/WheelGraphic";
import { business, gallery, images, reviews, services } from "../data/site";
import { useDocumentTitle } from "../utils/hooks";

const features = [
  {
    icon: "fa-truck-fast",
    title: "We come to you",
    text: "Driveway, office or parking lot — our mobile setup brings the repair to your car.",
  },
  {
    icon: "fa-palette",
    title: "Any color you want",
    text: "Gloss, matte or satin. Metallic, pearl, two-tone or a custom match to your build.",
  },
  {
    icon: "fa-shield-halved",
    title: "Built to last",
    text: "Proper prep and a protective clear coat for a finish that stands up to the road.",
  },
  {
    icon: "fa-medal",
    title: "Satisfaction guaranteed",
    text: "We stand behind every wheel and caliper that leaves our hands.",
  },
];

const stats = [
  { end: 4, label: "Specialist services" },
  { end: 5, label: "Step quality process" },
  { end: 6, label: "Days a week" },
  { text: "∞", label: "Color options" },
];

function Hero() {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    ref.current.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <section className="hero" ref={ref} onPointerMove={handleMove}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-word">SHAMS</div>
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-anim" style={{ "--d": "0.05s" }}>
            Temple Hills, MD · Mobile service
          </p>
          <h1 className="hero-title">
            <span className="line">
              <span style={{ "--d": "0.15s" }}>Repair.</span>
            </span>
            <span className="line">
              <span style={{ "--d": "0.27s" }}>Refinish.</span>
            </span>
            <span className="line">
              <span className="text-red" style={{ "--d": "0.39s" }}>
                Repaint.
              </span>
            </span>
          </h1>
          <p className="hero-sub hero-anim" style={{ "--d": "0.65s" }}>
            Curb rash, oxidation and tired paint — fixed in your driveway or at our Temple Hills
            shop. Custom colors and caliper painting too. <strong>{business.tagline}</strong>
          </p>
          <div className="hero-actions hero-anim" style={{ "--d": "0.8s" }}>
            <Link to="/contact" className="btn btn-primary">
              Get a free quote <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </Link>
            <a href={business.phoneHref} className="btn btn-ghost">
              <i className="fa-solid fa-phone" aria-hidden="true"></i> {business.phoneDisplay}
            </a>
          </div>
          <ul className="hero-points hero-anim" style={{ "--d": "0.95s" }}>
            <li><i className="fa-solid fa-circle-check" aria-hidden="true"></i>Mobile service</li>
            <li><i className="fa-solid fa-circle-check" aria-hidden="true"></i>Custom colors</li>
            <li><i className="fa-solid fa-circle-check" aria-hidden="true"></i>Free quotes</li>
          </ul>
        </div>

        <div className="hero-visual hero-anim" style={{ "--d": "0.35s" }}>
          <div className="hero-stripes" aria-hidden="true">
            <span /><span /><span /><span /><span />
          </div>
          <WheelGraphic className="hero-wheel" spin caliper />
          <div className="hero-photo">
            <img
              src={images.caliperPorsche}
              alt="Close-up of a silver five-spoke alloy wheel with a bright red painted brake caliper"
            />
          </div>
          <div className="hero-badge hero-badge--a">
            <i className="fa-solid fa-truck-fast" aria-hidden="true"></i>
            <span>
              <strong>We come to you</strong>Any time. Any where.
            </span>
          </div>
          <div className="hero-badge hero-badge--b">
            <span className="swatches" aria-hidden="true">
              <i style={{ "--c": "#e31b23" }} />
              <i style={{ "--c": "#16161a" }} />
              <i style={{ "--c": "#c3c5cb" }} />
              <i style={{ "--c": "#ff7a1a" }} />
              <i style={{ "--c": "#8a2be2" }} />
            </span>
            <span>
              <strong>Any color</strong>Gloss · Matte · Satin
            </span>
          </div>
        </div>
      </div>

      <a href="#services" className="scroll-cue" aria-label="Scroll to services">
        <span />
      </a>
    </section>
  );
}

export default function Home() {
  useDocumentTitle();

  return (
    <>
      <Hero />

      <Marquee
        className="ticker"
        items={[
          "Curb rash repair",
          "Oxidation removal",
          "Custom colors",
          "Caliper painting",
          "Mobile service",
          "Two-tone finishes",
          "Gloss · Matte · Satin",
        ]}
      />

      <section className="section" id="services">
        <div className="container">
          <div className="split-head">
            <SectionHead eyebrow="What we do" title="Four ways we" accent="transform wheels." />
            <Reveal delay={120} className="split-head-aside">
              <p>
                From a single scuffed rim to a full color change, every job gets proper prep,
                quality materials and a finish we're proud to put our name on.
              </p>
              <Link to="/services" className="link-arrow">
                All services <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </Reveal>
          </div>

          <div className="service-cards">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 110}>
                <TiltCard as={Link} to={`/services#${s.slug}`} className="service-card">
                  <span className="service-card-media">
                    <img src={s.image} alt={s.imageAlt} loading="lazy" />
                  </span>
                  <span className="service-card-body">
                    <span className="service-card-top">
                      <span className="service-card-icon">
                        <i className={`fa-solid ${s.icon}`} aria-hidden="true"></i>
                      </span>
                      <span className="service-card-num">{s.number}</span>
                    </span>
                    <span className="service-card-title">{s.title}</span>
                    <span className="service-card-text">{s.short}</span>
                    <span className="service-card-more">
                      Learn more <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </span>
                  </span>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt transform-section">
        <div className="container transform-grid">
          <Reveal variant="left">
            <ScanReveal
              src={images.beforeAfterChrome}
              alt="Before and after: a dull, curb-damaged multi-spoke wheel restored to a bright polished finish"
            />
          </Reveal>
          <div className="transform-copy">
            <SectionHead
              eyebrow="Before → After"
              title="From dull"
              accent="to dialed."
              text="Oxidation, curb rash and faded clear coat don't mean you need new wheels. We strip, repair and refinish what you already have — usually for far less than replacing them."
            />
            <ul className="check-list">
              {[
                "Curb rash and gouges filled and reshaped",
                "Corrosion treated, not just covered",
                "Factory-style or fully custom finish",
                "Protective clear coat to keep it looking new",
              ].map((item, i) => (
                <Reveal as="li" variant="left" delay={i * 90} key={item}>
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                  {item}
                </Reveal>
              ))}
            </ul>
            <Reveal delay={300}>
              <Link to="/services#oxidized-refinishing" className="btn btn-primary">
                See refinishing <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          {stats.map((s, i) => (
            <Reveal className="stat" key={s.label} delay={i * 100}>
              <span className="stat-value">{s.text ?? <CountUp end={s.end} />}</span>
              <span className="stat-label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" id="work">
        <div className="container">
          <SectionHead
            eyebrow="The gallery"
            title="Finishes &"
            accent="transformations."
            text="Refinished faces, custom colors and painted calipers. Tap any photo to see it up close."
            align="center"
          />
          <Gallery items={gallery} />
        </div>
      </section>

      <section className="section section--alt why-section">
        <div className="container">
          <SectionHead
            eyebrow="Why Shams"
            title="The difference is in"
            accent="the details."
            align="center"
          />
          <div className="feature-grid">
            {features.map((f, i) => (
              <Reveal className="feature" key={f.title} delay={i * 100}>
                <span className="feature-icon">
                  <i className={`fa-solid ${f.icon}`} aria-hidden="true"></i>
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section reviews-section">
          <div className="container">
            <SectionHead eyebrow="Reviews" title="What drivers" accent="are saying." align="center" />
            <div className="reviews-grid">
              {reviews.map((r, i) => (
                <Reveal className="review" key={r.name} delay={i * 100}>
                  <div className="review-stars" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }, (_, n) => (
                      <i className="fa-solid fa-star" aria-hidden="true" key={n}></i>
                    ))}
                  </div>
                  <blockquote>“{r.text}”</blockquote>
                  <p className="review-name">
                    {r.name}
                    {r.source && <span> · {r.source}</span>}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
