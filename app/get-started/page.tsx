import type { Metadata } from "next";
import Link from "next/link";
import GetStartedForm from "@/components/GetStartedForm";
import MotionWords from "@/components/MotionWords";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Get Started | Alipato",
  description:
    "Tell Alipato about your project. Start a conversation about custom software, websites, mobile apps, SEO/AEO, or AI automation.",
};

const nextSteps = [
  {
    step: "01",
    title: "Share your goals",
    description:
      "Select what you need and tell us what you want to build, automate, or improve.",
  },
  {
    step: "02",
    title: "Talk through the details",
    description:
      "Your brief opens directly in WhatsApp so we can discuss your workflow, priorities, and timeline.",
  },
  {
    step: "03",
    title: "Get a clear scope",
    description:
      "Receive a practical architecture, turnaround estimate, and next steps tailored to your business.",
  },
];

export default function GetStartedPage() {
  return (
    <>
      <main className="relative flex-grow overflow-hidden bg-canvas px-5 pb-20 pt-32 sm:px-8 lg:px-[6.25vw] lg:pt-40">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-64 left-1/2 h-[520px] w-[1040px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_94_26/0.14),rgb(242_19_104/0.04)_55%,transparent)]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-accent"
          >
            <Icon
              icon="solar:arrow-left-linear"
              size={16}
              className="transition-transform duration-150 ease-out group-hover:-translate-x-0.5"
            />
            Back to home
          </Link>

          <div className="mt-8 grid items-start gap-12 lg:mt-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h1
                data-reveal="heading"
                className="font-condensed text-[16vw] font-semibold uppercase leading-[0.86] tracking-[-0.01em] sm:text-[12vw] lg:text-[6.75rem]"
              >
                <MotionWords>
                  Your Next <br />
                  <span className="text-outline">Big Move.</span>
                </MotionWords>
              </h1>

              <p
                data-reveal
                data-reveal-delay="80"
                className="mt-7 max-w-[46ch] text-base font-light leading-relaxed text-muted md:text-lg"
              >
                Turn your business bottlenecks into working software and
                automation. Tell us where you want to go, and we’ll map out the
                fastest way to ship it.
              </p>

              <ol
                data-reveal
                data-reveal-delay="140"
                className="mt-10 border-t border-line"
              >
                {nextSteps.map((item) => (
                  <li
                    key={item.step}
                    className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-6"
                  >
                    <span className="pt-1 text-xs uppercase tracking-[0.16em] text-accent">
                      {item.step}
                    </span>
                    <div>
                      <h2 className="font-condensed text-2xl font-semibold uppercase leading-[0.95] text-fg md:text-[1.75rem]">
                        {item.title}
                      </h2>
                      <p className="mt-2 max-w-[46ch] text-sm font-light leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div
              data-reveal
              data-reveal-delay="100"
              className="lg:col-span-7"
            >
              <GetStartedForm />
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-4 border-t border-line px-5 py-8 text-sm font-light text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-[6.25vw]">
        <span>Prefer to talk right away?</span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="https://wa.me/639634644192"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-fg/85 transition-colors hover:text-accent"
          >
            <Icon icon="solar:chat-round-dots-linear" size={16} className="text-accent" />
            Contact Sales (+63 963 464 4192)
          </a>
          <a
            href="tel:+639634644192"
            className="inline-flex items-center gap-2 text-fg/85 transition-colors hover:text-accent"
          >
            <Icon icon="solar:phone-linear" size={16} className="text-accent" />
            +63 963 464 4192
          </a>
          <a
            href="mailto:alipatosolutions@gmail.com"
            className="inline-flex items-center gap-2 break-all text-fg/85 transition-colors hover:text-accent"
          >
            <Icon icon="solar:letter-linear" size={16} className="text-accent" />
            alipatosolutions@gmail.com
          </a>
        </div>
      </footer>
    </>
  );
}
