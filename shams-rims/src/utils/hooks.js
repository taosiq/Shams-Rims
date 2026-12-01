import { useEffect, useRef, useState } from "react";
import { business } from "../data/site";
import { getOpenStatus } from "./hours";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// True once the element scrolls into view (or always, without IntersectionObserver).
export function useInView({ threshold = 0.15, rootMargin = "0px 0px -8% 0px", once = true } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, inView];
}

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${business.name}` : `${business.name} | Rim & Caliper Repair in Temple Hills, MD`;
  }, [title]);
}

const computeStatus = () => getOpenStatus(business.hours, business.timeZone);

// Open/closed status that refreshes every minute.
export function useOpenStatus() {
  const [status, setStatus] = useState(computeStatus);
  useEffect(() => {
    const id = setInterval(() => setStatus(computeStatus()), 60000);
    return () => clearInterval(id);
  }, []);
  return status;
}
