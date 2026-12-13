"use client";

import type { ReactNode } from "react";

/** Opens the site-wide Ember panel (components/EmberWidget.tsx). */
export default function OpenEmberButton({
  mode = "voice",
  className,
  children,
}: {
  mode?: "chat" | "voice";
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent("ember:open", { detail: { mode } }))}
    >
      {children}
    </button>
  );
}
