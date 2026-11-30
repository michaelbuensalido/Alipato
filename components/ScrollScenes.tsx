"use client";

import { useEffect } from "react";

/** Small, bounded scroll scenes. No scroll interception or permanent render loop. */
export default function ScrollScenes() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-scene]"));
    const visible = new Set<HTMLElement>();
    let frame = 0;
    const reset = () => targets.forEach((element) => {
      element.style.removeProperty("transform");
      element.style.removeProperty("opacity");
    });
    const update = () => {
      frame = 0;
      if (reduce.matches || !desktop.matches) { reset(); return; }
      // Read every bound first, then write, avoiding alternating layout reads and writes.
      const measurements = [...visible].map((element) => ({
        element,
        rect: (element.closest("section") ?? element).getBoundingClientRect(),
      }));
      for (const { element, rect } of measurements) {
        if (element.dataset.scrollScene === "hero") {
          const progress = Math.max(0, Math.min(1, -rect.top / rect.height));
          element.style.transform = `translate3d(0, ${progress * 100}px, 0) scale(${1 - progress * .055})`;
          element.style.opacity = String(1 - progress * .45);
        } else {
          const progress = Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)));
          element.style.transform = `translate3d(0, ${(0.5 - progress) * 48}px, 0)`;
        }
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        element.dataset.sceneVisible = String(entry.isIntersecting);
        if (entry.isIntersecting) visible.add(element);
        else visible.delete(element);
      }
      schedule();
    }, { rootMargin: "160px 0px" });
    targets.forEach((element) => observer.observe(element));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduce.addEventListener("change", schedule);
    desktop.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
      desktop.removeEventListener("change", schedule);
      reset();
      targets.forEach((element) => element.removeAttribute("data-scene-visible"));
    };
  }, []);
  return null;
}
