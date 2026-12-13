"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#pricing", label: "Packages" },
  { href: "/ai-receptionist", label: "AI Receptionist" },
  { href: "/#work", label: "Work" },
  { href: "/#agency", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isGetStarted = pathname === "/get-started";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Highlight the link of the section currently in view.
  useEffect(() => {
    setActive(null);
    const sections = links
      .map((l) => document.getElementById(l.href.slice(2)))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const top = document.getElementById("top");
    const topIo = top
      ? new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), {
          rootMargin: "-45% 0px -50% 0px",
        })
      : null;
    if (top) topIo?.observe(top);
    return () => {
      io.disconnect();
      topIo?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-3 top-3 z-50 mx-auto max-w-[1220px] bg-surface/[.86] shadow-[inset_0_0_0_1px_rgba(255,255,255,.07),0_12px_32px_-12px_rgba(0,0,0,.6)] backdrop-blur-md transition-[border-radius] duration-200 sm:inset-x-6 lg:top-5 ${
        open ? "rounded-[28px]" : "rounded-full"
      }`}
    >
      <div className="relative flex h-14 items-center justify-between pl-5 pr-2 lg:h-[60px] lg:pl-6 lg:pr-2">
        <a href="/" className="group flex items-center" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo/logo.svg"
            alt="Alipato"
            className="h-8 w-auto object-contain transition-opacity duration-150 group-hover:opacity-90 lg:h-9"
          />
          <span className="sr-only">Alipato</span>
        </a>

        <nav
          aria-label="Primary"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 lg:flex"
        >
          {links.map((l) => {
            const isActive = l.href.startsWith("/#") ? active === l.href.slice(2) : pathname === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? "true" : undefined}
                className={`group relative whitespace-nowrap py-2.5 text-sm transition-colors duration-150 hover:text-fg ${
                  isActive ? "text-fg" : "text-fg/[.74]"
                }`}
              >
                {l.label}
                <span
                  className={`absolute inset-x-0 bottom-1 h-px origin-left bg-accent transition-transform duration-150 ease-out group-hover:scale-x-100 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/639634644192"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center whitespace-nowrap rounded-full px-4 text-[14px] font-medium text-fg shadow-[inset_0_0_0_1px_theme(colors.line)] transition duration-150 hover:-translate-y-px hover:text-accent hover:shadow-[inset_0_0_0_1px_theme(colors.accent)] xl:inline-flex"
          >
            Contact Sales
          </a>
          <Link
            href="/get-started"
            aria-current={isGetStarted ? "page" : undefined}
            className="group hidden h-11 items-center gap-2.5 whitespace-nowrap rounded-full bg-accent pl-5 pr-[18px] text-[15px] font-medium text-canvas transition duration-150 ease-out hover:-translate-y-px hover:brightness-110 active:translate-y-px active:scale-[.985] sm:inline-flex"
          >
            Get Started
            <Icon
              icon="solar:arrow-right-up-linear"
              size={17}
              className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-fg transition-colors hover:text-accent lg:hidden"
          >
            <Icon
              icon={open ? "solar:close-circle-linear" : "solar:hamburger-menu-linear"}
              size={24}
            />
          </button>
        </div>
      </div>

      <div className="lg:hidden">
        <div
          id="mobile-menu"
          data-open={open}
          inert={!open}
          aria-hidden={!open}
          className="mobile-menu"
        >
          <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col border-t border-line px-5 pb-5 pt-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-condensed border-b border-line/60 py-3 text-3xl font-semibold uppercase text-fg/85 transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <a
              href="https://wa.me/639634644192"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex h-12 items-center justify-center rounded-full text-[13px] font-medium text-fg shadow-[inset_0_0_0_1px_theme(colors.line)]"
            >
              Contact Sales
            </a>
            <Link
              href="/get-started"
              aria-current={isGetStarted ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-[13px] font-medium text-canvas"
            >
              Get Started
              <Icon icon="solar:arrow-right-up-linear" size={17} />
            </Link>
          </div>
          </div>
          </div>
        </div>
      </div>
    </header>
  );
}
