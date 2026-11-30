"use client";

import { useEffect } from "react";

/** Progressive enhancement: content stays visible when JS or motion is unavailable. */
export default function SiteMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const showAll = () => elements.forEach((element) => element.removeAttribute("data-reveal-pending"));

    const setup = () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      showAll();
      if (preference.matches || !window.IntersectionObserver) return;

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          observer?.unobserve(element);
          if (element.dataset.revealed || !element.animate) continue;
          element.dataset.revealed = "true";
          const words = Array.from(element.querySelectorAll<HTMLElement>(".motion-word"));
          const targets = words.length ? words : [element];
          element.removeAttribute("data-reveal-pending");
          targets.forEach((target, index) => {
          const animation = target.animate(
            [
              { opacity: 0, translate: words.length ? "0 .65em" : "0 24px", rotate: words.length ? "2deg" : "0deg" },
              { opacity: 1, translate: "0 0", rotate: "0deg" },
            ],
            {
              duration: words.length ? 800 : 650,
              delay: words.length ? Math.min(index * 65, 260) : Math.min(Number(element.dataset.revealDelay) || 0, 270),
              easing: "cubic-bezier(.22,1,.36,1)",
              fill: "backwards",
            },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
          });
        }
      }, { threshold: 0, rootMargin: "0px 0px 96px 0px" });
      // Prepare offscreen content before it enters view, never hide visible content.
      const positions = elements.map((element) => element.getBoundingClientRect().top);
      elements.forEach((element, index) => {
        if (element.dataset.revealed || !element.animate) return;
        if (positions[index] < window.innerHeight) {
          element.dataset.revealed = "true";
          return;
        }
        element.setAttribute("data-reveal-pending", "");
        observer?.observe(element);
      });
    };

    // Never let an entrance animation conceal keyboard focus.
    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      let element = target.closest<HTMLElement>("[data-reveal]");
      while (element) {
        observer?.unobserve(element);
        element.dataset.revealed = "true";
        element.removeAttribute("data-reveal-pending");
        element.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
        element = element.parentElement?.closest<HTMLElement>("[data-reveal]") ?? null;
      }
    };
    setup();
    preference.addEventListener("change", setup);
    document.addEventListener("focusin", onFocus);
    return () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      showAll();
      preference.removeEventListener("change", setup);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);
  return null;
}
