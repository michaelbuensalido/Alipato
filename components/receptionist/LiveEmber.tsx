"use client";

import { useEffect, useRef, useState } from "react";
import EmberOrb, { type EmberMood } from "../EmberOrb";

/** The ember on its own, switching between listening and talking so visitors see it come alive. */
export default function LiveEmber({ size = 220, showLabel = true }: { size?: number; showLabel?: boolean }) {
  const [mood, setMood] = useState<EmberMood>("listening");
  const level = useRef(0);

  useEffect(() => {
    let talking = false;
    let timer: ReturnType<typeof setTimeout>;
    const flip = () => {
      talking = !talking;
      setMood(talking ? "talking" : "listening");
      timer = setTimeout(flip, talking ? 3200 : 2600);
    };
    timer = setTimeout(flip, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <EmberOrb mood={mood} level={level} size={size} />
      {showLabel && (
        <p className="mt-1 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted" aria-live="off">
          <span className={`h-1.5 w-1.5 rounded-full ${mood === "talking" ? "bg-accent" : "bg-muted"}`} />
          {mood === "talking" ? "Ember is talking" : "Ember is listening"}
        </p>
      )}
    </div>
  );
}
