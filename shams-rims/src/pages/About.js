import CtaBand from "../components/CtaBand";
import Marquee from "../components/Marquee";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import logo from "../assets/images/logo.jpg";
import { business, gallery, images } from "../data/site";
import { formatRange } from "../utils/hours";
import { useDocumentTitle } from "../utils/hooks";

const values = [
  {
    icon: "fa-ruler-combined",
    title: "Precision prep",
    text: "A finish is only as good as what's underneath. We never skip the cleaning, stripping and sanding.",
  },
  {
    icon: "fa-truck-fast",
    title: "Real convenience",
    text: "Mobile service built around your schedule — not the other way around.",
  },
  {
    icon: "fa-spray-can-sparkles",
    title: "Color know-how",
    text: "From factory silver to candy two-tones, we help you pick a finish you'll love for years.",
  },
  {
    icon: "fa-handshake",
    title: "Straight talk",
    text: "Free quotes and honest advice — including when a repair isn't worth doing.",
  },
];

export default function About() {
  useDocumentTitle("About");
  const strip = gallery.slice(0, 8);

  return (
    <>
      <PageHero
        crumb="About"
        title="Built on"
        accent="craft."
        text="A rim and caliper specialist from Temple Hills, Maryland — with a simple promise: any time, any where."
        image={images.glossBlack}
        bgWord="ABOUT"
      />

      <section className="section about-story">
        <div className="container about-grid">
          <Reveal variant="left" className="about-visual">
            <div className="about-logo-card">
              <img src={logo} alt="Shams Auto Rims logo — Repair & Painting Services, Any Time Any Where" />
            </div>
            <div className="about-photo about-photo--a">
              <img src={images.powderCoat} alt="Wheels hanging in a paint booth after coating" loading="lazy" />
            </div>
            <div className="about-photo about-photo--b">
              <img src={images.customPurple} alt="Gloss black wheel with a purple lip" loading="lazy" />
            </div>
          </Reveal>

          <div className="about-copy">
            <SectionHead eyebrow="Our story" title="Wheel people," accent="through and through." />
            <Reveal delay={100}>
              <p className="lead">
                {business.name} — also known as {business.altName} — is a wheel and caliper repair
                and painting specialist based in Temple Hills, Maryland.
              </p>
              <p>
                Our motto is printed right on our logo: <strong>Any Time, Any Where.</strong> Most
                drivers don't have days to leave their car at a body shop, so we built our service
                around coming to them. Curb rash on the way to work, oxidized wheels on a weekend
                project, a color change before a car meet — we bring the tools to your driveway, or
                you can visit us at the shop.
              </p>
              <p>
                Every job gets the same care: honest advice, proper prep and a finish we're proud to
                put our name on.
              </p>
            </Reveal>
            <Reveal delay={200} className="about-sign">
              <span className="about-sign-line" aria-hidden="true" />
              <span>{business.tagline}</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="about-strip" aria-label="Recent work">
        <div className="image-marquee">
          <div className="image-marquee-track">
            {[...strip, ...strip].map((item, i) => (
              <figure className="image-marquee-item" key={`${item.title}-${i}`} aria-hidden={i >= strip.length || undefined}>
                <img src={item.src} alt={i >= strip.length ? "" : item.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="What drives us" title="Four things we" accent="never compromise." align="center" />
          <div className="feature-grid">
            {values.map((v, i) => (
              <Reveal className="feature" key={v.title} delay={i * 100}>
                <span className="feature-icon">
                  <i className={`fa-solid ${v.icon}`} aria-hidden="true"></i>
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Two ways to work with us" title="Your place" accent="or ours." align="center" />
          <div className="ways-grid">
            <Reveal variant="left" className="way-card">
              <span className="way-icon">
                <i className="fa-solid fa-house" aria-hidden="true"></i>
              </span>
              <h3>At your place</h3>
              <p>
                Home, office or parking lot. Tell us where the car is and we'll bring the repair to
                you — no drop-off, no waiting room.
              </p>
              <a href={business.smsHref} className="link-arrow">
                Text us your location & photos <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </a>
            </Reveal>
            <Reveal variant="right" className="way-card way-card--shop">
              <span className="way-icon">
                <i className="fa-solid fa-warehouse" aria-hidden="true"></i>
              </span>
              <h3>At our shop</h3>
              <p>
                {business.address.street}, {business.address.city}, {business.address.region}{" "}
                {business.address.zip}
              </p>
              <ul className="way-hours">
                {business.hours.map((h) => (
                  <li key={h.label}>
                    <span>{h.label}</span>
                    <span>{formatRange(h)}</span>
                  </li>
                ))}
              </ul>
              <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Get directions <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee className="ticker ticker--red" reverse items={["Any time", "Any where", "Shams Auto Rims", "Repair & painting services"]} />

      <CtaBand />
    </>
  );
}
