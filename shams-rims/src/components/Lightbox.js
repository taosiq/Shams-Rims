import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function Lightbox({ items, index, onClose, onIndex }) {
  const closeRef = useRef(null);
  const count = items.length;
  const item = items[index];

  const prev = useCallback(() => onIndex((index - 1 + count) % count), [index, count, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % count), [index, count, onIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    document.body.classList.add("no-scroll");
    closeRef.current?.focus();
    return () => {
      document.body.classList.remove("no-scroll");
      previouslyFocused?.focus?.();
    };
  }, []);

  const stop = (fn) => (e) => {
    e.stopPropagation();
    fn();
  };

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close">
        <i className="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
      {count > 1 && (
        <button type="button" className="lb-btn lb-prev" onClick={stop(prev)} aria-label="Previous image">
          <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
        </button>
      )}
      <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
        <img key={item.src} src={item.src} alt={item.alt} />
        <figcaption>
          <span className="lb-cat">{item.category}</span>
          <span className="lb-title">{item.title}</span>
          <span className="lb-count">
            {index + 1} / {count}
          </span>
        </figcaption>
      </figure>
      {count > 1 && (
        <button type="button" className="lb-btn lb-next" onClick={stop(next)} aria-label="Next image">
          <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
      )}
    </div>,
    document.body
  );
}
