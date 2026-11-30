"use client";

import { useEffect, useState, type FormEvent } from "react";
import Icon from "./Icon";

const WHATSAPP_NUMBER = "639634644192";
const SALES_EMAIL = "alipatosolutions@gmail.com";

const services = [
  "Custom Software & Systems",
  "Web & Mobile Development",
  "Local SEO & AEO",
  "AI Agents & Automation",
  "Digital Consulting",
  "Help me choose",
];

const inputClass =
  "mt-2.5 w-full border-b border-line bg-transparent pb-3 text-base font-light text-fg outline-none transition-colors duration-300 focus:border-accent placeholder:text-muted/70";

export default function GetStartedForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [brief, setBrief] = useState("");
  const [error, setError] = useState("");
  const [submittedLinks, setSubmittedLinks] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("service");
    if (!param) return;
    const match = services.find(
      (s) => s.toLowerCase() === param.trim().toLowerCase(),
    );
    if (match) setSelected([match]);
  }, []);

  function toggleService(service: string) {
    setError("");
    setSelected((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service],
    );
  }

  function buildMessage() {
    const cleanName = name.trim();
    const cleanCompany = company.trim();
    const cleanBrief = brief.trim();
    const chosenServices = selected.join(", ");

    const intro = cleanName
      ? cleanCompany
        ? `Hi Alipato! I'm ${cleanName} from ${cleanCompany}.`
        : `Hi Alipato! I'm ${cleanName}.`
      : cleanCompany
        ? `Hi Alipato! Reaching out from ${cleanCompany}.`
        : "Hi Alipato! I'd like to start a project.";

    const lines = [intro];
    if (chosenServices) lines.push(`Interested in: ${chosenServices}`);
    if (cleanBrief) lines.push("", cleanBrief);

    const subject = cleanCompany
      ? `Project Inquiry — ${cleanCompany}`
      : "Project Inquiry — Alipato";

    return { message: lines.join("\n"), subject };
  }

  function buildUrls() {
    const { message, subject } = buildMessage();
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const mailtoUrl = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

    return { whatsappUrl, mailtoUrl };
  }

  const hasDraft = Boolean(
    selected.length > 0 || name.trim() || company.trim() || brief.trim(),
  );
  const contactSalesHref = hasDraft
    ? buildUrls().mailtoUrl
    : `mailto:${SALES_EMAIL}`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (selected.length === 0) {
      setError("Please select at least one service above.");
      return;
    }

    if (!brief.trim()) {
      setError("Please share a few details about your project.");
      return;
    }

    setError("");
    const urls = buildUrls();
    setSubmittedLinks(urls);

    const popup = window.open(urls.whatsappUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.assign(urls.whatsappUrl);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[18px] bg-surface p-7 shadow-[inset_0_0_0_1px_theme(colors.line)] md:p-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-6">
        <div>
          <h2 className="font-condensed text-4xl font-semibold uppercase leading-[0.92] text-fg md:text-5xl">
            Project <span className="text-outline">Brief</span>
          </h2>
          <p className="mt-2 text-sm font-light leading-relaxed text-muted">
            Share a few details and continue directly with our team on WhatsApp.
          </p>
        </div>
        <span className="text-xs uppercase tracking-[0.16em] text-accent">
          Replies in &lt;24h
        </span>
      </div>

      <div className="mt-7 space-y-7">
        <fieldset>
          <legend className="text-xs uppercase tracking-[0.16em] text-muted">
            What do you need? <span className="text-accent">*</span>
          </legend>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {services.map((service) => {
              const active = selected.includes(service);
              return (
                <button
                  key={service}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleService(service)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition duration-150 ease-out ${
                    active
                      ? "bg-accent text-canvas"
                      : "text-fg/85 shadow-[inset_0_0_0_1px_theme(colors.line)] hover:text-fg hover:shadow-[inset_0_0_0_1px_rgb(255_94_26/0.45)]"
                  }`}
                >
                  {active && <Icon icon="solar:check-circle-linear" size={15} />}
                  {service}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <div>
            <label
              htmlFor="project-name"
              className="block text-xs uppercase tracking-[0.16em] text-muted"
            >
              Your name <span className="text-muted/60">(optional)</span>
            </label>
            <input
              id="project-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="What should we call you?"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="project-company"
              className="block text-xs uppercase tracking-[0.16em] text-muted"
            >
              Business or website <span className="text-muted/60">(optional)</span>
            </label>
            <input
              id="project-company"
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={140}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Clinic, brand, or URL"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="project-brief"
            className="block text-xs uppercase tracking-[0.16em] text-muted"
          >
            About your project <span className="text-accent">*</span>
          </label>
          <textarea
            id="project-brief"
            name="brief"
            required
            maxLength={2000}
            rows={4}
            value={brief}
            onChange={(e) => {
              setBrief(e.target.value);
              if (error) setError("");
            }}
            placeholder="What would you like to build or automate? Share your goals, current tools, or target timeline."
            className={`${inputClass} resize-y leading-relaxed`}
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 animate-[fadeIn_0.25s_ease-out] text-xs text-flame"
        >
          {error}
        </p>
      )}

      {submittedLinks && !error && (
        <div
          role="status"
          className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[18px] bg-accent/10 p-4 text-sm text-fg shadow-[inset_0_0_0_1px_rgb(255_94_26/0.4)]"
        >
          <div className="flex items-center gap-2.5">
            <Icon
              icon="solar:check-circle-linear"
              size={20}
              className="shrink-0 text-accent"
            />
            <span>
              Your brief is ready in WhatsApp (+63 963 464 4192). Didn’t open?
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <a
              href={submittedLinks.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4 hover:opacity-85"
            >
              Open WhatsApp
            </a>
            <a
              href={submittedLinks.mailtoUrl}
              className="text-muted underline underline-offset-4 hover:text-fg"
            >
              Send via email instead
            </a>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="group inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-accent px-6 text-[15px] font-medium text-canvas transition duration-150 ease-out hover:-translate-y-px hover:brightness-110 active:translate-y-px active:scale-[.985]"
        >
          Continue on WhatsApp
          <Icon
            icon="solar:arrow-right-up-linear"
            size={17}
            className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>
        <a
          href={contactSalesHref}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium text-fg shadow-[inset_0_0_0_1px_theme(colors.line)] transition duration-150 ease-out hover:-translate-y-px hover:text-accent hover:shadow-[inset_0_0_0_1px_theme(colors.accent)]"
        >
          <Icon icon="solar:letter-linear" size={18} />
          Contact Sales
        </a>
      </div>

      <p className="mt-4 text-xs font-light leading-relaxed text-muted">
        Opens WhatsApp (+63 963 464 4192) with your brief pre-filled so you can
        review before sending.
      </p>
    </form>
  );
}
