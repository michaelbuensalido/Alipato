import type { Metadata } from "next";
import Image from "next/image";
import Icon from "@/components/Icon";
import MotionWords from "@/components/MotionWords";
import Contact from "@/components/Contact";
import LiveEmber from "@/components/receptionist/LiveEmber";
import OpenEmberButton from "@/components/receptionist/OpenEmberButton";
import MissedCallCalculator from "@/components/receptionist/MissedCallCalculator";
import { tiers, peso } from "@/lib/receptionist";

export const metadata: Metadata = {
  title: "AI Receptionist | Meet Ember | Alipato",
  description:
    "Ember is Alipato's AI receptionist for Philippine businesses. She answers every call and website chat 24/7, books appointments into your calendar and sends you every lead. Plans from ₱4,999 a month.",
};

const pad = "px-5 sm:px-8 lg:px-[6.25vw]";
const h2 =
  "font-condensed text-[13vw] font-semibold uppercase leading-[0.86] tracking-[-0.01em] md:text-[8vw] lg:text-[6.5rem]";
const label = "text-xs uppercase tracking-[0.16em] text-accent";
const btnPrimary =
  "inline-flex h-[46px] items-center gap-2 rounded-full bg-accent pl-[22px] pr-5 text-[15px] font-medium text-canvas transition hover:brightness-110";
const btnGhost =
  "inline-flex h-[46px] items-center gap-2 rounded-full border border-line px-5 text-[15px] font-medium text-fg transition hover:border-fg/40";

const flow = [
  {
    icon: "solar:phone-calling-linear",
    title: "A customer reaches out",
    text: "They call your number or tap “Talk to Ember” on your website, any hour of the day.",
  },
  {
    icon: "solar:chat-round-dots-linear",
    title: "Ember answers",
    text: "She greets them, answers questions from what you taught her, and finds out what they need.",
  },
  {
    icon: "solar:calendar-add-linear",
    title: "She books it",
    text: "She checks your real calendar, confirms the details and books the slot. The invite goes out by itself.",
  },
  {
    icon: "solar:letter-linear",
    title: "You get the details",
    text: "Name, number, reason and a short summary land in your inbox, so you can follow up in seconds.",
  },
];

const industries = [
  { icon: "solar:health-linear", name: "Clinics & dental", text: "Books check-ups and answers “magkano?” without tying up your front desk." },
  { icon: "solar:scissors-linear", name: "Salons & spas", text: "Fills your chairs while your hands are busy with clients." },
  { icon: "solar:chef-hat-linear", name: "Restaurants", text: "Takes reservation requests and answers hours and menu questions during the rush." },
  { icon: "solar:wheel-linear", name: "Auto shops", text: "Captures repair requests and books service slots, even after closing." },
  { icon: "solar:home-2-linear", name: "Real estate", text: "Qualifies buyers and renters before your agents call back." },
  { icon: "solar:snowflake-linear", name: "Aircon & home services", text: "Catches every urgent job and books the visit." },
];

const setupSteps = [
  { n: "01", title: "Free audit call", text: "30 minutes with our team. We learn your services, prices, hours and how you book, then send your tailored quote." },
  { n: "02", title: "We build your Ember", text: "Her script, your knowledge base and the calendar connection, set up for your business." },
  { n: "03", title: "You test her", text: "Call and chat with her yourself. We adjust until she sounds like your front desk." },
  { n: "04", title: "Go live", text: "We forward your number and add her to your website. You start getting summaries." },
];

const faqs = [
  {
    q: "Will customers know they're talking to an AI?",
    a: "Ember introduces herself as your assistant and is honest about being an AI if someone asks. Most callers simply care that someone answered and helped.",
  },
  {
    q: "Does she speak Tagalog?",
    a: "Ember replies in clear English and understands callers who speak Tagalog or Taglish, so nobody has to switch languages to be helped.",
  },
  {
    q: "What if she can't answer something?",
    a: "She never makes things up. She takes a message with the caller's details and sends it to you. On Blaze, she can also transfer urgent calls to your staff.",
  },
  {
    q: "Can I keep my current number?",
    a: "Yes. Your number stays yours and we set up call forwarding, so unanswered or after-hours calls go to Ember. If you need a new number, we set one up and bill it at cost.",
  },
  {
    q: "What happens if I use up my minutes?",
    a: "Ember keeps answering. Extra minutes are billed at the per-minute rate of your plan, so you never miss a call because of a limit.",
  },
  {
    q: "Can I try her first?",
    a: "Right now. Tap “Talk to Ember” on this page to chat or call her. She's Alipato's own receptionist, built the same way we build yours.",
  },
];

export default function AiReceptionistPage() {
  return (
    <main className="flex flex-grow flex-col">
      {/* Hero */}
      <section id="top" className={`relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44 ${pad}`}>
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[620px] w-[620px] rounded-full bg-accent/10 blur-[140px]" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className={label}>AI Receptionist · Meet Ember</p>
            <h1 data-reveal="heading" className="font-condensed mt-6 text-[15vw] font-semibold uppercase leading-[0.84] tracking-[-0.012em] md:text-[9vw] lg:text-[7.5rem]">
              <MotionWords>
                Never Miss Another <span className="text-outline">Customer</span>
              </MotionWords>
            </h1>
            <p className="mt-8 max-w-[52ch] text-lg font-light leading-relaxed text-muted">
              Ember is Alipato&apos;s AI receptionist. She answers every call and website chat 24/7, books appointments
              into your calendar, and sends you every lead, while you focus on your customers.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <OpenEmberButton mode="voice" className={btnPrimary}>
                <Icon icon="solar:microphone-3-linear" size={18} /> Talk to Ember now
              </OpenEmberButton>
              <a href="#free-audit" className={btnGhost}>
                Book a free audit <Icon icon="solar:arrow-down-linear" size={18} />
              </a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-2">
              {["Answers 24/7", "Books into your calendar", "Understands Taglish", "Free audit & tailored pricing"].map((c) => (
                <li key={c} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-muted">{c}</li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-line">
              <Image
                src="/images/receptionist/hero.jpg"
                alt="A phone glowing orange on a shop counter after closing time, answered by Ember"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/20 to-transparent" />
            </div>
            <div className="relative mt-4 flex items-center gap-4 rounded-[18px] border border-line bg-surface/90 p-4 backdrop-blur md:absolute md:-top-12 md:right-4 md:mt-0 md:w-[330px]">
              <div className="shrink-0"><LiveEmber size={84} showLabel={false} /></div>
              <div className="text-sm">
                <p className="text-xs uppercase tracking-[0.16em] text-accent">Incoming call · 11:42 PM</p>
                <p className="mt-1 text-fg">&ldquo;Hi! Thank you for calling. This is Ember. How can I help you today?&rdquo;</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is Ember */}
      <section className={`border-y border-line/60 bg-surface py-24 md:py-32 ${pad}`}>
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex justify-center">
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-0 rounded-full bg-accent/15 blur-3xl" />
              <LiveEmber size={300} />
            </div>
          </div>
          <div>
            <p className={label}>What is Ember?</p>
            <h2 data-reveal="heading" className={`${h2} mt-6`}>
              <MotionWords>A Front Desk <span className="text-outline">That Never</span> Sleeps</MotionWords>
            </h2>
            <p className="mt-8 max-w-[56ch] text-lg font-light leading-relaxed text-muted">
              <em className="not-italic text-fg">Alipato</em> means ember: the small spark that keeps a fire going. Ember
              is the AI voice and chat assistant we build for your business, trained on your services, prices and
              schedule. She sounds natural, stays polite on the busiest day, and never puts a customer on hold.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {[
                ["24/7", "Every call and chat answered"],
                ["1st", "Ring. No hold music."],
                ["0", "Leads lost to voicemail"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-condensed text-5xl font-semibold text-accent md:text-6xl">{k}</dt>
                  <dd className="mt-2 text-sm text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={`py-24 md:py-32 ${pad}`}>
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-6 md:mb-20">
            <h2 data-reveal="heading" className={h2}>
              <MotionWords>From The Call <span className="text-outline">To Your Inbox</span></MotionWords>
            </h2>
            <span className="pb-3 text-sm text-muted">(04 Steps)</span>
          </div>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {flow.map((s, i) => (
              <li key={s.title} data-reveal data-reveal-delay={i * 100} className="group relative rounded-[18px] border border-line bg-surface p-7 transition hover:border-accent/50">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Icon icon={s.icon} size={24} />
                  </span>
                  <span className="font-condensed text-outline text-5xl font-semibold">0{i + 1}</span>
                </div>
                <h3 className="font-condensed mt-8 text-3xl font-semibold uppercase leading-[0.95]">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>

          {/* Mock of what the owner receives */}
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
            <div className="rounded-[18px] border border-line bg-surface p-7">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Live conversation</p>
              <div className="mt-5 space-y-3 text-sm">
                <p className="max-w-[80%] rounded-2xl rounded-bl-sm border border-line bg-canvas px-4 py-2.5">Hi! Thank you for calling Bloom Dental. This is Ember. How can I help you today?</p>
                <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-accent px-4 py-2.5 text-canvas">Hello po, magkano po ang cleaning? Pwede bukas ng umaga?</p>
                <p className="max-w-[80%] rounded-2xl rounded-bl-sm border border-line bg-canvas px-4 py-2.5">Cleaning starts at ₱1,500. Tomorrow I have 9:00 AM or 10:30 AM open. Which works for you?</p>
                <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-accent px-4 py-2.5 text-canvas">9 AM po.</p>
              </div>
            </div>
            <div className="rounded-[18px] border border-accent/30 bg-gradient-to-br from-accent/10 to-flame/5 p-7">
              <p className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-accent">
                <Icon icon="solar:letter-linear" size={16} /> New booking · sent to you
              </p>
              <dl className="mt-5 space-y-3 text-sm">
                {[
                  ["Caller", "Maria Santos · 0917 123 4567"],
                  ["Booked", "Cleaning · Tue, 9:00 AM"],
                  ["Summary", "First visit. Asked about price, booked the earliest morning slot."],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[84px_1fr] gap-3 border-b border-line/60 pb-3 last:border-0">
                    <dt className="text-muted">{k}</dt>
                    <dd className="text-fg">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-muted">Sample conversation for illustration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="missed-calls" className={`border-y border-line/60 bg-surface/40 py-24 md:py-32 ${pad}`}>
        <div className="mx-auto max-w-[1440px]">
          <p className={label}>Missed-call calculator</p>
          <h2 data-reveal="heading" className={`${h2} mb-14 mt-6 md:mb-16`}>
            <MotionWords>What Are Missed Calls <span className="text-outline">Costing You?</span></MotionWords>
          </h2>
          <MissedCallCalculator />
        </div>
      </section>

      {/* Industries */}
      <section className={`py-24 md:py-32 ${pad}`}>
        <div className="mx-auto max-w-[1440px]">
          <h2 data-reveal="heading" className={`${h2} mb-14 md:mb-16`}>
            <MotionWords>Built For Busy <span className="text-outline">PH Businesses</span></MotionWords>
          </h2>
          <ul className="grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((b) => (
              <li key={b.name} className="bg-canvas p-7 transition hover:bg-surface">
                <Icon icon={b.icon} size={28} className="text-accent" />
                <h3 className="font-condensed mt-6 text-2xl font-semibold uppercase">{b.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Free audit */}
      <section id="free-audit" className={`py-24 md:py-32 ${pad}`}>
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 overflow-hidden rounded-[18px] border border-accent/30 bg-gradient-to-br from-accent/10 via-surface to-flame/5 p-7 md:p-12 lg:grid-cols-[1.1fr_1fr]">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-accent/20 blur-[120px]" />
          <div className="relative">
            <p className={label}>Start here · Free</p>
            <h2 data-reveal="heading" className={`${h2} mt-6`}>
              <MotionWords>Start With A <span className="text-outline">Free Audit</span></MotionWords>
            </h2>
            <p className="mt-8 max-w-[54ch] text-lg font-light leading-relaxed text-muted">
              Every business takes calls differently, so we don&apos;t sell Ember off the shelf. Book a free 30-minute
              audit call. We look at how your customers reach you today, then recommend the package that fits, or
              build a plan priced around exactly what your business needs.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <OpenEmberButton mode="chat" className={btnPrimary}>
                <Icon icon="solar:calendar-add-linear" size={18} /> Book my free audit
              </OpenEmberButton>
              <a href="/get-started?service=ai-receptionist" className={btnGhost}>
                Send us your details <Icon icon="solar:arrow-right-up-linear" size={18} />
              </a>
            </div>
            <p className="mt-4 text-xs text-muted">Free and no obligation. Ember can book it for you in under a minute.</p>
          </div>

          <ol className="relative space-y-3">
            {[
              ["solar:phone-calling-linear", "Your calls today", "How many calls and messages you get, when they peak, and how many go unanswered."],
              ["solar:checklist-minimalistic-linear", "What Ember should handle", "FAQs, bookings, messages, urgent transfers: we map your call flow together."],
              ["solar:plug-circle-linear", "Your tools", "Your calendar, CRM, phone number and website, and how Ember connects to them."],
              ["solar:tag-price-linear", "Your tailored price", "A clear quote: one of our packages, or a custom plan with the minutes and features you need."],
            ].map(([icon, title, text], i) => (
              <li key={title} className="flex gap-4 rounded-[14px] border border-line bg-canvas/80 p-5 backdrop-blur">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Icon icon={icon} size={22} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted">Step 0{i + 1}</p>
                  <h3 className="font-condensed mt-1 text-2xl font-semibold uppercase leading-none">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className={`border-y border-line/60 bg-surface py-24 md:py-32 ${pad}`}>
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-16">
            <div>
              <p className={label}>Packages</p>
              <h2 data-reveal="heading" className={`${h2} mt-6`}>
                <MotionWords>Pick Your <span className="text-outline">Flame</span></MotionWords>
              </h2>
            </div>
            <p className="max-w-[40ch] pb-2 text-sm text-muted">
              Starting points for most businesses. After your free audit, we tailor the plan and price to what you
              need. Every plan includes Ember on your phone line and your website (chat and voice), setup, testing and support.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {tiers.map((t) => {
              const hot = Boolean(t.badge);
              return (
                <article
                  key={t.id}
                  className={`relative flex flex-col overflow-hidden rounded-[18px] border bg-canvas ${hot ? "border-accent shadow-[0_0_60px_-20px_rgba(255,94,26,0.6)]" : "border-line"}`}
                >
                  <div className="relative aspect-[4/3]">
                    <Image src={t.image} alt={t.imageAlt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/30 to-transparent" />
                    {t.badge && (
                      <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-medium text-canvas">{t.badge}</span>
                    )}
                    <div className="absolute bottom-4 left-6">
                      <p className="text-xs uppercase tracking-[0.16em] text-accent">{t.tagline}</p>
                      <h3 className="font-condensed text-5xl font-semibold uppercase leading-none">{t.name}</h3>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6 pt-5">
                    <p className="text-sm text-muted">{t.intro}</p>
                    <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">Starting at</p>
                    <p className="mt-1 flex items-baseline gap-2">
                      <span className="font-condensed text-6xl font-semibold leading-none">{peso(t.monthly)}</span>
                      <span className="text-sm text-muted">/ month</span>
                    </p>
                    <p className="mt-2 text-sm text-muted">
                      {t.minutes.toLocaleString()} talk minutes included · {peso(t.extraMinute)} per extra minute
                    </p>
                    <p className="mt-1 text-sm text-muted">One-time setup {peso(t.setup)}</p>
                    <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
                      {t.features.map((f) => (
                        <li key={f} className="flex gap-3">
                          <Icon icon="solar:check-circle-linear" size={18} className="mt-0.5 shrink-0 text-accent" />
                          <span className={f.startsWith("Everything") ? "font-medium text-fg" : "text-fg/90"}>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-xs text-muted">Good fit: {t.goodFit}</p>
                    <a
                      href={`/get-started?service=ai-receptionist&plan=${t.id}`}
                      className={`mt-6 justify-center ${hot ? btnPrimary : btnGhost}`}
                    >
                      Get {t.name} <Icon icon="solar:arrow-right-up-linear" size={18} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[18px] border border-line bg-canvas p-6 md:flex-row md:items-center md:p-8">
            <div className="flex items-start gap-4">
              <Icon icon="solar:widget-add-linear" size={30} className="mt-1 shrink-0 text-accent" />
              <div>
                <h3 className="font-condensed text-3xl font-semibold uppercase leading-none">Need something different?</h3>
                <p className="mt-2 max-w-[60ch] text-sm text-muted">
                  More minutes, several branches, outbound follow-up calls or a connection to your own system. We&apos;ll
                  build a custom plan and price it after your free audit.
                </p>
              </div>
            </div>
            <a href="#free-audit" className={`shrink-0 ${btnPrimary}`}>
              Get a tailored quote <Icon icon="solar:arrow-up-linear" size={18} />
            </a>
          </div>
          <p className="mt-8 text-center text-xs text-muted">
            Phone line not included: we forward your existing number, or set up a new one billed at cost. Not sure
            which plan fits? <a href="#faq" className="underline hover:text-fg">Read the FAQ</a> or ask Ember.
          </p>
        </div>
      </section>

      {/* Setup */}
      <section className={`py-24 md:py-32 ${pad}`}>
        <div className="mx-auto max-w-[1440px]">
          <h2 data-reveal="heading" className={`${h2} mb-14 md:mb-16`}>
            <MotionWords>Live In <span className="text-outline">Four Steps</span></MotionWords>
          </h2>
          <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {setupSteps.map((s) => (
              <li key={s.n} data-reveal>
                <span className="font-condensed text-outline block text-7xl font-semibold leading-none">{s.n}</span>
                <div aria-hidden="true" className="mt-5 flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  <span className="h-px flex-1 bg-gradient-to-r from-accent/80 via-blaze/50 to-flame/20" />
                </div>
                <h3 className="font-condensed mt-6 text-3xl font-semibold uppercase">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Trust */}
      <section className={`border-y border-line/60 bg-surface py-20 ${pad}`}>
        <div className="mx-auto grid max-w-[1440px] gap-8 md:grid-cols-3">
          {[
            ["solar:shield-check-linear", "Your data stays yours", "Calls and messages are handled under the Data Privacy Act of 2012. Recordings and summaries belong to you."],
            ["solar:calendar-linear", "Your tools, your control", "Ember books into your own calendar and CRM through access you can revoke any time. We never ask for your passwords."],
            ["solar:users-group-rounded-linear", "A real team behind her", "Alipato's team builds, tests and tunes Ember for you, and keeps improving her from real calls."],
          ].map(([icon, title, text]) => (
            <div key={title} className="flex gap-4">
              <Icon icon={icon} size={28} className="shrink-0 text-accent" />
              <div>
                <h3 className="font-condensed text-2xl font-semibold uppercase">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`py-24 md:py-32 ${pad}`}>
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 data-reveal="heading" className={h2}>
            <MotionWords>Good <span className="text-outline">Questions</span></MotionWords>
          </h2>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg text-fg">
                  {f.q}
                  <Icon icon="solar:add-circle-linear" size={24} className="shrink-0 text-accent transition group-open:rotate-45" />
                </summary>
                <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={`pb-24 ${pad}`}>
        <div className="relative mx-auto flex max-w-[1440px] flex-col items-center overflow-hidden rounded-[18px] border border-line bg-surface px-6 py-16 text-center md:py-20">
          <div aria-hidden="true" className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
          <LiveEmber size={150} showLabel={false} />
          <h2 className="font-condensed relative mt-4 text-5xl font-semibold uppercase leading-[0.9] md:text-7xl">
            Hear Ember <span className="text-outline">For Yourself</span>
          </h2>
          <p className="relative mt-5 max-w-[48ch] text-muted">
            She&apos;s answering right now. Chat with her or call her from your browser, then book a free audit call.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <OpenEmberButton mode="voice" className={btnPrimary}>
              <Icon icon="solar:microphone-3-linear" size={18} /> Call Ember
            </OpenEmberButton>
            <OpenEmberButton mode="chat" className={btnGhost}>
              <Icon icon="solar:chat-round-line-linear" size={18} /> Chat with Ember
            </OpenEmberButton>
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
