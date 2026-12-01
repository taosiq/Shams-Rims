import { useState } from "react";
import Reveal from "./Reveal";

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq">
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `faq-${i}`;
        return (
          <Reveal className={`faq-item${isOpen ? " is-open" : ""}`} key={item.q} delay={i * 70}>
            <h3 className="faq-q">
              <button
                type="button"
                id={`${id}-btn`}
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="faq-text">{item.q}</span>
                <span className="faq-icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div className="faq-panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`}>
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
