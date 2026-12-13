"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { RetellClient } from "retell-client-js-sdk";
import EmberOrb from "./EmberOrb";

// Ember, Alipato's AI receptionist, by voice call or typed chat.
// Visitors fill a short form first; the answers go into the call as dynamic
// variables, so Ember greets them by name and never has to catch an email by ear.
// Both keys are public by design: the Retell public key only works on the domains
// allowed in Retell (API Keys → Public Keys), and every call must pass reCAPTCHA v3.
const RETELL_PUBLIC_KEY = "public_key_4dd8ac53815395a2f28f8";
const RETELL_AGENT_ID = "agent_ec9df9cd60e05fc688e8eaff73"; // voice
const RETELL_CHAT_AGENT_ID = "agent_b989f43d353b037da0d42bfc78"; // chat
const RETELL_API = "https://api.retellai.com";
const MAX_CHAT_MESSAGES = 30; // per chat, to protect credits

// Shown whenever Ember can't take a conversation: Retell credit used up (HTTP 402 /
// "no_valid_payment"), too many calls at once, or Retell is down.
const UNAVAILABLE = "Ember isn't available right now. Please try again later.";
const UNAVAILABLE_REASONS = /no_valid_payment|concurrency_limit|error_/;
const RECAPTCHA_SITE_KEY = "6Le-1EYuAAAAADncXbx3onfw-NfTKUZxxLhzAePx";


type Stage = "closed" | "form" | "connecting" | "live" | "ended" | "error" | "chat";
type Mode = "chat" | "voice";
type ChatMsg = { role: "agent" | "user"; content: string };

// Same calls Retell's own widget makes: public key + reCAPTCHA header on create-chat.
async function retellPost<T>(path: string, body: unknown, recaptcha?: string): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json", Authorization: `Bearer ${RETELL_PUBLIC_KEY}` };
  if (recaptcha) headers["g-recaptcha-response"] = recaptcha;
  const r = await fetch(RETELL_API + path, { method: "POST", headers, body: JSON.stringify(body) });
  if (!r.ok) throw Object.assign(new Error(`chat ${r.status}`), { status: r.status });
  return r.json();
}
type Session = ReturnType<RetellClient["createWebCall"]>;

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (key: string, opts: { action: string }) => Promise<string>;
    };
  }
}

function getRecaptchaToken(): Promise<string> {
  return new Promise((resolve, reject) => {
    const g = window.grecaptcha;
    if (!g) return reject(new Error("recaptcha"));
    g.ready(() => g.execute(RECAPTCHA_SITE_KEY, { action: "ember_call" }).then(resolve, reject));
  });
}

const input =
  "w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none";
const label = "mb-1 block text-xs font-medium text-muted";

export default function EmberWidget() {
  const [stage, setStage] = useState<Stage>("closed");
  const [error, setError] = useState("");
  const [muted, setMuted] = useState(false);
  const [talking, setTalking] = useState(false);
  const voiceLevel = useRef(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const session = useRef<Session | null>(null);
  const [mode, setMode] = useState<Mode>("chat");
  const [chatId, setChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [chatEnded, setChatEnded] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const wentLive = useRef(false);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, waiting]);

  useEffect(() => () => void session.current?.end(), []);

  // Any button on the site can open the panel: window.dispatchEvent(new CustomEvent("ember:open", { detail: { mode: "voice" } }))
  useEffect(() => {
    const onOpen = (e: Event) => {
      const m = (e as CustomEvent<{ mode?: Mode }>).detail?.mode;
      if (m) setMode(m);
      setStage((cur) => (cur === "closed" || cur === "ended" || cur === "error" ? "form" : cur));
    };
    window.addEventListener("ember:open", onOpen);
    return () => window.removeEventListener("ember:open", onOpen);
  }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // Visitors type 09171234567, 9171234567 or +639171234567; Ember gets +63 format.
  const phoneE164 = () => {
    const d = form.phone.replace(/\D/g, "");
    if (!d) return "";
    if (d.startsWith("63")) return `+${d}`;
    return `+63${d.replace(/^0/, "")}`;
  };

  const firstName = () => form.name.trim().split(/\s+/)[0] || "";
  const dynamicVars = (channel: Mode) => ({
    caller_name: form.name.trim(),
    greet_name: firstName() ? `, ${firstName()}` : "",
    caller_email: form.email.trim().toLowerCase(),
    caller_phone: phoneE164(),
    business_name: "",
    interest: "",
    channel,
    contact_verb: channel === "chat" ? "messaging" : "calling",
    // What Ember still needs for a booking; she asks for all of it in one chat message.
    missing_details: [
      !form.name.trim() && "full name",
      "business name",
      "what you would like help with",
      !form.email.trim() && "email",
    ]
      .filter(Boolean)
      .join(", "),
  });

  async function startChat() {
    setError("");
    setChatEnded(false);
    setMessages([{ role: "agent", content: `Hi${firstName() ? ` ${firstName()}` : ""}! Thank you for messaging Alipato, this is Ember. How can I help you today?` }]);
    setStage("chat");
    try {
      const token = await getRecaptchaToken();
      const chat = await retellPost<{ chat_id: string }>(
        "/create-chat",
        { agent_id: RETELL_CHAT_AGENT_ID, retell_llm_dynamic_variables: dynamicVars("chat"), metadata: { source: "alipatosolutions.com chat" } },
        token
      );
      setChatId(chat.chat_id);
    } catch {
      setError(UNAVAILABLE);
      setStage("error");
    }
  }

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !chatId || waiting || chatEnded) return;
    const next: ChatMsg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setDraft("");
    setWaiting(true);
    try {
      const r = await retellPost<{ messages?: { role: string; content?: string; name?: string }[] }>("/create-chat-completion", { chat_id: chatId, content: text });
      const replies = (r.messages || []).filter((m) => m.role === "agent" && m.content).map((m) => ({ role: "agent" as const, content: m.content! }));
      setMessages([...next, ...replies]);
      const ended = (r.messages || []).some((m) => m.role === "tool_call_invocation" && m.name === "end_call");
      if (ended || next.filter((m) => m.role === "user").length >= MAX_CHAT_MESSAGES) setChatEnded(true);
    } catch (err) {
      const status = (err as { status?: number }).status ?? 0;
      if (status === 402 || status === 429 || status >= 500) {
        // Credit ran out or Retell can't take the chat: say so and close the chat.
        setMessages([...next, { role: "agent", content: UNAVAILABLE }]);
        setChatEnded(true);
      } else {
        setMessages([...next, { role: "agent", content: "Sorry, I lost the connection for a moment. Please send that again." }]);
      }
    } finally {
      setWaiting(false);
    }
  }

  function start(e: React.FormEvent) {
    e.preventDefault();
    if (mode === "chat") startChat();
    else startCall();
  }

  async function startCall() {
    setError("");
    setStage("connecting");
    wentLive.current = false;
    try {
      const recaptchaToken = await getRecaptchaToken();
      const client = new RetellClient({ key: RETELL_PUBLIC_KEY });
      const call = client.createWebCall({
        agent_id: RETELL_AGENT_ID,
        recaptchaToken,
        audio: { emitRawAudioSamples: true },
        metadata: { source: "alipatosolutions.com form" },
        retell_llm_dynamic_variables: dynamicVars("voice"),
        hooks: {
          onStatus: (s) => {
            if (s === "live") {
              wentLive.current = true;
              setStage("live");
            }
            if (s === "ended") setStage((cur) => (cur === "error" ? cur : "ended"));
          },
          onAgentStartTalking: () => setTalking(true),
          onAgentStopTalking: () => {
            setTalking(false);
            voiceLevel.current = 0;
          },
          // Ember's voice loudness drives the flame (RMS of each audio chunk, scaled to 0–1).
          onAudio: (samples) => {
            let sum = 0;
            for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
            voiceLevel.current = Math.min(1, Math.sqrt(sum / (samples.length || 1)) * 6);
          },
          onEnd: (e) => {
            if (UNAVAILABLE_REASONS.test(e?.disconnection_reason || "")) {
              setError(UNAVAILABLE);
              setStage("error");
            }
          },
          onError: () => {
            setError(wentLive.current ? "The call dropped. Please check your connection and try again." : UNAVAILABLE);
            setStage("error");
          },
        },
      });
      session.current = call;
    } catch (err) {
      const msg = String((err as Error)?.message || err);
      setError(
        /permission|NotAllowed|microphone/i.test(msg)
          ? "Please allow microphone access in your browser, then try again."
          : UNAVAILABLE
      );
      setStage("error");
    }
  }

  async function endCall() {
    await session.current?.end();
    session.current = null;
    setStage("ended");
  }

  function toggleMute() {
    if (!session.current) return;
    if (muted) session.current.unmute();
    else session.current.mute();
    setMuted(!muted);
  }

  const open = stage !== "closed";
  const valid = form.name.trim() && /\S+@\S+\.\S+/.test(form.email);

  return (
    <>
      <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="lazyOnload" />

      {open && (
        <div
          role="dialog"
          aria-label="Talk to Ember, Alipato's AI receptionist"
          className="fixed bottom-24 right-4 z-[60] w-[min(92vw,360px)] rounded-2xl border border-line bg-surface p-5 text-fg shadow-2xl sm:right-6"
        >
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent">Alipato AI</p>
              <p className="font-display text-xl uppercase leading-tight tracking-tight">{mode === "chat" ? "Chat with Ember" : "Talk with Ember"}</p>
            </div>
            <button
              type="button"
              onClick={() => (stage === "live" || stage === "connecting" ? endCall() : setStage("closed"))}
              className="rounded-md px-2 py-1 text-muted hover:text-fg"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          {stage === "form" && (
            <form onSubmit={start} className="space-y-3">
              <p className="text-sm text-muted">Share your details, then chat or talk with Ember, our AI receptionist. She replies in English and understands Tagalog and Taglish.</p>
              <div role="tablist" aria-label="Choose chat or voice" className="grid grid-cols-2 gap-1 rounded-full border border-line bg-canvas p-1">
                {(["chat", "voice"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={mode === m}
                    onClick={() => setMode(m)}
                    className={`flex items-center justify-center gap-2 rounded-full py-1.5 text-sm transition ${mode === m ? "bg-surface text-fg shadow" : "text-muted hover:text-fg"}`}
                  >
                    {m === "chat" ? <ChatIcon /> : <MicIcon />}
                    {m === "chat" ? "Chat" : "Voice"}
                  </button>
                ))}
              </div>
              <div>
                <label htmlFor="ember-name" className={label}>Your name</label>
                <input id="ember-name" className={input} value={form.name} onChange={set("name")} autoComplete="name" placeholder="Juan Dela Cruz" required />
              </div>
              <div>
                <label htmlFor="ember-email" className={label}>Email <span className="font-normal">(for your booking invite)</span></label>
                <input id="ember-email" type="email" className={input} value={form.email} onChange={set("email")} autoComplete="email" placeholder="juan@gmail.com" required />
              </div>
              <div>
                <label htmlFor="ember-phone" className={label}>Mobile <span className="font-normal">(optional)</span></label>
                <div className="flex">
                  <span className="flex items-center rounded-l-lg border border-r-0 border-line bg-surface px-3 text-sm text-muted">+63</span>
                  <input id="ember-phone" type="tel" inputMode="tel" className={`${input} rounded-l-none`} value={form.phone} onChange={set("phone")} autoComplete="tel-national" placeholder="917 123 4567" />
                </div>
              </div>
              <button
                type="submit"
                disabled={!valid}
                className="w-full rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-canvas transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span className="inline-flex items-center gap-2">{mode === "chat" ? <><ChatIcon /> Start chat</> : <><MicIcon /> Start voice call</>}</span>
              </button>
              <p className="text-[11px] leading-relaxed text-muted/80">
                Your details are used only for this conversation and our follow-up, under the Data Privacy Act of 2012. {mode === "voice" ? "The call may be recorded and ends after 5 minutes." : "The chat may be saved."} Protected by reCAPTCHA: Google&apos;s{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline">Privacy Policy</a> and{" "}
                <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline">Terms</a> apply.
              </p>
            </form>
          )}

          {stage === "chat" && (
            <div className="flex flex-col">
              <div ref={listRef} className="-mx-1 mb-3 flex max-h-[46vh] min-h-[220px] flex-col gap-2 overflow-y-auto px-1" aria-live="polite">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      m.role === "user" ? "self-end rounded-br-sm bg-accent text-canvas" : "self-start rounded-bl-sm border border-line bg-canvas text-fg"
                    }`}
                  >
                    {m.content.replace(/\*\*(.+?)\*\*/g, "$1")}
                  </div>
                ))}
                {waiting && (
                  <div className="self-start rounded-2xl rounded-bl-sm border border-line bg-canvas px-3 py-2 text-sm text-muted">
                    <span className="inline-flex gap-1"><Dot d={0} /><Dot d={150} /><Dot d={300} /></span>
                  </div>
                )}
                {chatEnded && <p className="mt-1 text-center text-xs text-muted">Chat ended. Start a new one any time.</p>}
              </div>
              {chatEnded ? (
                <button type="button" onClick={() => setStage("form")} className="rounded-full border border-line px-4 py-2 text-sm">
                  New chat
                </button>
              ) : (
                <form onSubmit={sendMessage} className="flex items-center gap-2">
                  <label htmlFor="ember-msg" className="sr-only">Message</label>
                  <input
                    id="ember-msg"
                    className={input}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={chatId ? "Type your message…" : "Connecting…"}
                    disabled={!chatId}
                    autoComplete="off"
                    maxLength={500}
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim() || !chatId || waiting}
                    className="shrink-0 rounded-full bg-accent p-2.5 text-canvas transition disabled:opacity-40"
                    aria-label="Send"
                  >
                    <SendIcon />
                  </button>
                </form>
              )}
              <button type="button" onClick={() => { setMode("voice"); startCall(); }} className="mt-3 inline-flex items-center justify-center gap-1.5 self-center text-xs text-muted hover:text-fg">
                <MicIcon /> Rather talk? Switch to a voice call
              </button>
            </div>
          )}

          {(stage === "connecting" || stage === "live") && (
            <div className="flex flex-col items-center gap-2 py-2 text-center">
              <EmberOrb mood={stage === "connecting" ? "connecting" : talking ? "talking" : "listening"} level={voiceLevel} size={170} />
              <p className="text-sm" aria-live="polite">
                {stage === "connecting" ? "Connecting to Ember…" : talking ? "Ember is talking…" : "Ember is listening. Go ahead."}
              </p>
              <div className="flex gap-3">
                <button type="button" onClick={toggleMute} disabled={stage !== "live"} className="rounded-full border border-line px-4 py-2 text-sm disabled:opacity-40">
                  {muted ? "Unmute" : "Mute"}
                </button>
                <button type="button" onClick={endCall} className="rounded-full bg-blaze px-4 py-2 text-sm font-semibold text-canvas">
                  End call
                </button>
              </div>
            </div>
          )}

          {stage === "ended" && (
            <div className="space-y-3 py-2 text-center">
              <p className="text-sm">Thank you{form.name ? `, ${form.name.trim().split(/\s+/)[0]}` : ""}! If you booked a call, the invite is on its way to your email.</p>
              <button type="button" onClick={() => setStage("form")} className="rounded-full border border-line px-4 py-2 text-sm">
                Call again
              </button>
            </div>
          )}

          {stage === "error" && (
            <div className="flex flex-col items-center gap-3 py-2 text-center">
              {error === UNAVAILABLE && <EmberOrb mood="connecting" size={110} />}
              <p className={`text-sm ${error === UNAVAILABLE ? "text-fg" : "text-blaze"}`} role="alert">{error}</p>
              {error === UNAVAILABLE && (
                <p className="text-xs text-muted">
                  You can still reach our team:{" "}
                  <a href="/get-started" className="text-accent underline">send us your details</a> and we&apos;ll get back to you.
                </p>
              )}
              <button type="button" onClick={() => setStage("form")} className="rounded-full border border-line px-4 py-2 text-sm">
                Try again
              </button>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setStage(open ? (stage === "live" ? stage : "closed") : "form")}
        className={`fixed bottom-6 right-4 z-[60] flex items-center gap-2.5 rounded-full bg-accent py-2 pr-5 text-sm font-semibold text-canvas shadow-lg shadow-accent/30 transition hover:brightness-110 sm:right-6 ${open ? "pl-5" : "pl-2"}`}
        aria-expanded={open}
      >
        {open ? (
          <span aria-hidden="true">✕</span>
        ) : (
          // A tiny live ember in a dark "coal", so it glows against the orange button.
          <span aria-hidden="true" className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-canvas ring-1 ring-black/20">
            <span className="absolute -inset-3 flex items-center justify-center">
              <EmberOrb mood="listening" size={60} />
            </span>
          </span>
        )}
        {open ? "Close" : "Talk to Ember"}
      </button>
    </>
  );
}

function MicIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Dot({ d }: { d: number }) {
  return <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d}ms` }} />;
}
