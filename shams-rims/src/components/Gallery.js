import { useState } from "react";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";

export default function Gallery({ items }) {
  const categories = ["All", ...new Set(items.map((i) => i.category))];
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState(-1);
  const filtered = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <>
      <Reveal className="filters" role="group" aria-label="Filter gallery">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-btn${active === cat ? " is-active" : ""}`}
            aria-pressed={active === cat}
            onClick={() => setActive(cat)}
          >
            {cat}
            <span className="filter-count">
              {cat === "All" ? items.length : items.filter((i) => i.category === cat).length}
            </span>
          </button>
        ))}
      </Reveal>

      <div className="gallery-grid" key={active}>
        {filtered.map((item, i) => (
          <button
            type="button"
            key={item.title}
            className={`gallery-item gallery-item--${item.shape || "square"}`}
            style={{ "--i": i }}
            onClick={() => setOpen(i)}
            aria-label={`View larger: ${item.title}`}
          >
            <img src={item.src} alt={item.alt} loading="lazy" />
            <span className="gallery-caption">
              <span className="gallery-cat">{item.category}</span>
              <span className="gallery-title">{item.title}</span>
            </span>
            <span className="gallery-zoom" aria-hidden="true">
              <i className="fa-solid fa-expand"></i>
            </span>
          </button>
        ))}
      </div>

      {open >= 0 && (
        <Lightbox items={filtered} index={open} onIndex={setOpen} onClose={() => setOpen(-1)} />
      )}
    </>
  );
}
