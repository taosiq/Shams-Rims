import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import CtaBand from "../components/CtaBand";
import Faq from "../components/Faq";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import { business, faqs, images, processSteps, services } from "../data/site";
import { useDocumentTitle } from "../utils/hooks";

// Vertical timeline whose red line fills as you scroll through it.
function ProcessTimeline() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.6 - r.top) / r.height;
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="timeline" ref={ref} style={{ "--progress": progress }}>
      <span className="timeline-track" aria-hidden="true">
        <span className="timeline-fill" />
      </span>
      <ol className="timeline-list">
      {processSteps.map((step, i) => (
        <Reveal
          as="li"
          key={step.title}
          variant={i % 2 ? "left" : "right"}
          className={`timeline-step${progress >= (i + 0.35) / processSteps.length ? " is-active" : ""}`}
        >
          <span className="timeline-dot">{String(i + 1).padStart(2, "0")}</span>
          <div className="timeline-card">
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </Reveal>
      ))}
      </ol>
    </div>
  );
}

export default function Services() {
  useDocumentTitle("Services");

  return (
    <>
      <PageHero
        crumb="Services"
        title="Our"
        accent="services."
        text="Repair, refinishing and custom paint for rims and calipers — done at your location or in our Temple Hills shop."
        image={images.refinishedPair}
        bgWord="SERVICES"
      />

      <section className="section services-section">
        <div className="container">
          <Reveal className="service-tabs" aria-label="Jump to a service">
            {services.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="service-tab">
                <i className={`fa-solid ${s.icon}`} aria-hidden="true"></i>
                {s.title}
              </a>
            ))}
          </Reveal>

          {services.map((s, i) => (
            <article id={s.slug} key={s.slug} className={`service-row${i % 2 ? " service-row--flip" : ""}`}>
              <Reveal variant="wipe" className="service-media">
                <img src={s.image} alt={s.imageAlt} loading="lazy" />
                <span className="service-media-num" aria-hidden="true">
                  {s.number}
                </span>
              </Reveal>

              <div className="service-body">
                <Reveal>
                  <span className="service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true"></i>
                  </span>
                  <span className="eyebrow">Service {s.number}</span>
                  <h2 className="service-title">{s.title}</h2>
                  <p className="service-desc">{s.description}</p>
                </Reveal>
                <ul className="check-list">
                  {s.features.map((f, j) => (
                    <Reveal as="li" variant="left" delay={j * 80} key={f}>
                      <i className="fa-solid fa-check" aria-hidden="true"></i>
                      {f}
                    </Reveal>
                  ))}
                </ul>
                <Reveal delay={200} className="service-actions">
                  <Link to={`/contact?service=${s.slug}`} className="btn btn-primary">
                    Book this service <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                  <a href={business.phoneHref} className="btn btn-ghost">
                    <i className="fa-solid fa-phone" aria-hidden="true"></i> Call
                  </a>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--alt process-section">
        <div className="container">
          <SectionHead
            eyebrow="How it works"
            title="Our five-step"
            accent="process."
            text="Every job follows the same careful routine, whether it's one scuffed rim or a full set in a new color."
            align="center"
          />
          <ProcessTimeline />
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <SectionHead
            eyebrow="FAQ"
            title="Good"
            accent="questions."
            text="Still wondering about something? Call or text — we're happy to help."
          />
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand title="Ready to transform" accent="your wheels?" />
    </>
  );
}
