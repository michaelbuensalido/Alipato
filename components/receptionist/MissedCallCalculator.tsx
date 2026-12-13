"use client";

import { useState } from "react";
import { peso } from "@/lib/receptionist";

const WEEKS_PER_MONTH = 4.33;

function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm text-muted">{label}</label>
        <span className="font-condensed text-2xl font-semibold text-fg">{format(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#FF5E1A]"
      />
    </div>
  );
}

export default function MissedCallCalculator() {
  const [missed, setMissed] = useState(10);
  const [value, setValue] = useState(1500);
  const [rate, setRate] = useState(30);

  const lost = Math.round(missed * WEEKS_PER_MONTH * (rate / 100) * value);
  const customers = Math.round(missed * WEEKS_PER_MONTH * (rate / 100));

  return (
    <div className="grid gap-8 rounded-[18px] border border-line bg-surface p-7 md:grid-cols-[1.1fr_1fr] md:p-10">
      <div className="space-y-7">
        <Slider id="calc-missed" label="Missed calls and messages per week" value={missed} min={1} max={60} step={1} format={(n) => String(n)} onChange={setMissed} />
        <Slider id="calc-value" label="What one customer is worth to you" value={value} min={200} max={20000} step={100} format={peso} onChange={setValue} />
        <Slider id="calc-rate" label="How many of those callers would have booked" value={rate} min={5} max={80} step={5} format={(n) => `${n}%`} onChange={setRate} />
      </div>
      <div className="flex flex-col justify-between gap-6 rounded-[14px] border border-accent/30 bg-gradient-to-br from-accent/15 via-blaze/10 to-flame/10 p-7">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted">You could be losing about</p>
          <p className="font-condensed mt-2 text-6xl font-semibold leading-none text-fg md:text-7xl" aria-live="polite">
            {peso(lost)}
          </p>
          <p className="mt-2 text-sm text-muted">a month, or about {customers} customers who called someone else.</p>
        </div>
        <p className="text-sm text-fg/90">
          Ember answers every one of them, starting at <span className="font-semibold text-accent">{peso(4999)}/month</span>.
        </p>
      </div>
    </div>
  );
}
