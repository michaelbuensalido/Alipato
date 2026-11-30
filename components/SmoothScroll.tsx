"use client";

import { useEffect } from "react";

/** Space left above a section for the fixed navbar. */
const HEADER_OFFSET = 96;

function animateTo(y: number) {
  window.scrollTo({
    top: Math.max(0, y),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}

function scrollToElement(el: HTMLElement) {
  animateTo(el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
  // Move keyboard focus to the section without a second jump.
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

/**
 * Smoothly animates same-page links (e.g. "/#pricing", "#contact", "/") instead of jumping,
 * using native browser scrolling, leaving wheel and touch scrolling untouched.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;

      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;

      if (url.hash) {
        const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (!el) return;
        e.preventDefault();
        scrollToElement(el);
        if (url.hash !== window.location.hash) history.pushState(null, "", url.hash);
      } else if (url.search === window.location.search) {
        // Logo / home link while already on that page: glide to the top.
        e.preventDefault();
        animateTo(0);
        if (window.location.hash) history.pushState(null, "", url.pathname);
      }
    };

    document.addEventListener("click", onClick);

    // Let the browser restore hash positions; do not jump back to the top.
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
