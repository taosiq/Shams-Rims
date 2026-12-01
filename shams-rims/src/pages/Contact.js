import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import SocialLinks from "../components/SocialLinks";
import { business, images, services } from "../data/site";
import { formatRange } from "../utils/hours";
import { useDocumentTitle, useOpenStatus } from "../utils/hooks";

const SERVICE_OPTIONS = [...services.map((s) => s.title), "Something else"];
const LOCATIONS = ["Mobile — come to me", "I'll visit the shop", "Not sure yet"];

const quickActions = [
  { icon: "fa-phone", label: "Call us", value: business.phoneDisplay, href: business.phoneHref },
  { icon: "fa-comment-sms", label: "Text photos", value: business.phoneDisplay, href: business.smsHref },
  { icon: "fa-envelope", label: "Email", value: business.email, href: `mailto:${business.email}` },
  {
    icon: "fa-location-dot",
    label: "Visit the shop",
    value: `${business.address.city}, ${business.address.region}`,
    href: business.directionsUrl,
    external: true,
  },
];

const emptyForm = (service = "") => ({
  name: "",
  phone: "",
  email: "",
  vehicle: "",
  service,
  location: LOCATIONS[0],
  message: "",
});

function validate(f) {
  const errors = {};
  if (!f.name.trim()) errors.name = "Please tell us your name.";
  if (f.phone.replace(/\D/g, "").length < 10) errors.phone = "Please enter a 10-digit phone number.";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
    errors.email = "That email address doesn't look right.";
  if (!f.service) errors.service = "Choose the service you're interested in.";
  if (!f.message.trim()) errors.message = "Tell us a little about the job.";
  return errors;
}

function Field({ id, label, error, children, optional }) {
  return (
    <div className={`field${error ? " has-error" : ""}`}>
      {children}
      <label htmlFor={id}>
        {label}
        {optional && <span className="field-optional"> (optional)</span>}
      </label>
      {error && (
        <p className="field-error" id={`${id}-error`}>
          <i className="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  useDocumentTitle("Contact & Free Quotes");
  const [params] = useSearchParams();
  const preset = services.find((s) => s.slug === params.get("service"))?.title || "";
  const status = useOpenStatus();

  const [form, setForm] = useState(() => emptyForm(preset));
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState("idle"); // idle | sending | sent | mailto | error

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((errs) => ({ ...errs, [name]: undefined }));
  };

  const fieldProps = (name) => ({
    id: `f-${name}`,
    name,
    value: form[name],
    onChange: update,
    placeholder: " ",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `f-${name}-error` : undefined,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    const firstError = Object.keys(errs)[0];
    if (firstError) {
      document.getElementById(`f-${firstError}`)?.focus();
      return;
    }

    const subject = `Quote request: ${form.service} — ${form.name}`;
    const lines = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "—"}`,
      `Vehicle: ${form.vehicle || "—"}`,
      `Service: ${form.service}`,
      `Where: ${form.location}`,
      "",
      form.message,
    ];

    if (business.formEndpoint) {
      setResult("sending");
      try {
        const res = await fetch(business.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...form, _subject: subject }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setResult("sent");
        setForm(emptyForm());
      } catch {
        setResult("error");
      }
      return;
    }

    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setResult("mailto");
  };

  return (
    <>
      <PageHero
        crumb="Contact"
        title="Let's talk"
        accent="wheels."
        text="Free quotes, honest advice and fast replies. The quickest way? Text us a few photos."
        image={images.powderCoat}
        bgWord="CONTACT"
      />

      <section className="section contact-section">
        <div className="container">
          <div className="quick-grid">
            {quickActions.map((a, i) => (
              <Reveal key={a.label} delay={i * 90}>
                <a
                  href={a.href}
                  className="quick-card"
                  {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span className="quick-icon">
                    <i className={`fa-solid ${a.icon}`} aria-hidden="true"></i>
                  </span>
                  <span className="quick-label">{a.label}</span>
                  <span className="quick-value">{a.value}</span>
                  <i className="fa-solid fa-arrow-right quick-arrow" aria-hidden="true"></i>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="contact-grid">
            <Reveal variant="left" className="form-card">
              <span className="eyebrow">Free quote</span>
              <h2 className="form-title">
                Tell us about <em>your wheels.</em>
              </h2>

              {result === "sent" ? (
                <div className="form-result is-success" role="status">
                  <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                  <h3>Message sent!</h3>
                  <p>Thanks — we'll get back to you shortly. Need us sooner? Call {business.phoneDisplay}.</p>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setResult("idle")}>
                    Send another
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <Field id="f-name" label="Your name" error={errors.name}>
                      <input type="text" autoComplete="name" {...fieldProps("name")} />
                    </Field>
                    <Field id="f-phone" label="Phone number" error={errors.phone}>
                      <input type="tel" autoComplete="tel" {...fieldProps("phone")} />
                    </Field>
                  </div>
                  <div className="form-row">
                    <Field id="f-email" label="Email" optional error={errors.email}>
                      <input type="email" autoComplete="email" {...fieldProps("email")} />
                    </Field>
                    <Field id="f-vehicle" label="Vehicle (year, make, model)" optional>
                      <input type="text" {...fieldProps("vehicle")} />
                    </Field>
                  </div>
                  <Field id="f-service" label="Service" error={errors.service}>
                    <select {...fieldProps("service")} className={form.service ? "has-value" : ""}>
                      <option value="" disabled>
                        Choose a service
                      </option>
                      {SERVICE_OPTIONS.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <fieldset className="pill-group">
                    <legend>Where should we do the work?</legend>
                    <div className="pills">
                      {LOCATIONS.map((loc) => (
                        <label key={loc} className={`pill${form.location === loc ? " is-checked" : ""}`}>
                          <input
                            type="radio"
                            name="location"
                            value={loc}
                            checked={form.location === loc}
                            onChange={update}
                          />
                          {loc}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <Field id="f-message" label="What needs doing?" error={errors.message}>
                    <textarea rows="5" {...fieldProps("message")} />
                  </Field>

                  {result === "mailto" && (
                    <div className="form-result is-info" role="status">
                      <p>
                        <i className="fa-solid fa-envelope-open-text" aria-hidden="true"></i> Your email app
                        should open with the message ready — just press send. Nothing opened? Email{" "}
                        <a href={`mailto:${business.email}`}>{business.email}</a> or call{" "}
                        <a href={business.phoneHref}>{business.phoneDisplay}</a>.
                      </p>
                    </div>
                  )}
                  {result === "error" && (
                    <div className="form-result is-error" role="alert">
                      <p>
                        <i className="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Something went
                        wrong sending your message. Please call <a href={business.phoneHref}>{business.phoneDisplay}</a>{" "}
                        or try again.
                      </p>
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary btn-block" disabled={result === "sending"}>
                    {result === "sending" ? "Sending…" : "Send my request"}
                    <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
                  </button>
                  <p className="form-note">Tip: you can attach photos in the email, or text them to us.</p>
                </form>
              )}
            </Reveal>

            <Reveal variant="right" className="info-card">
              <p className={`status-pill${status.open ? " is-open" : ""}`}>
                <span className="status-dot" aria-hidden="true" />
                {status.text}
              </p>
              <h3>Shop hours</h3>
              <ul className="hours-list">
                {business.hours.map((h) => (
                  <li key={h.label} className={h.days.includes(status.day) ? "is-today" : undefined}>
                    <span>{h.label}</span>
                    <span>{formatRange(h)}</span>
                  </li>
                ))}
              </ul>
              <h3>Find us</h3>
              <p className="info-address">
                {business.address.street}
                <br />
                {business.address.city}, {business.address.region} {business.address.zip}
              </p>
              <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                <i className="fa-solid fa-diamond-turn-right" aria-hidden="true"></i> Get directions
              </a>
              <SocialLinks className="info-socials" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="map-section" aria-label="Map">
        <iframe
          src={business.mapEmbedUrl}
          title={`Map showing ${business.name} at ${business.fullAddress}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        ></iframe>
      </section>
    </>
  );
}
