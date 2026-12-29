"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Look = { background: string; color: string; accent: string; on: string; radius: string; font: string; weight: number };

const house: Look = { background: "#ffffff", color: "#14161a", accent: "#164cf4", on: "#ffffff", radius: "0.75rem", font: "var(--font-sans)", weight: 600 };

const pieces: { by: string; title: string; text: string; action: string; alone: Look }[] = [
  {
    by: "Website, made by marketing",
    title: "See it on your own data",
    text: "A 20 minute call with someone who runs it every day.",
    action: "Book a demo",
    alone: { background: "#1b1033", color: "#f3ecff", accent: "#a855f7", on: "#1b1033", radius: "1.75rem", font: "ui-rounded, system-ui, sans-serif", weight: 800 },
  },
  {
    by: "Proposal, made by sales",
    title: "Renew with 32 seats",
    text: "It covers everyone who works in Northwind today.",
    action: "Choose this option",
    alone: { background: "#fbf3e2", color: "#3a2a14", accent: "#a4510b", on: "#ffffff", radius: "0rem", font: "Georgia, serif", weight: 400 },
  },
  {
    by: "App, made by product",
    title: "Invite your team",
    text: "They get an email with a link that works for a week.",
    action: "Send invites",
    alone: { background: "#e6f6ef", color: "#0b3b2a", accent: "#0d7a53", on: "#ffffff", radius: "0.25rem", font: "ui-monospace, Menlo, monospace", weight: 500 },
  },
];

/** The same three pieces of work, with and without a library to build from. */
export function LibraryDrift() {
  const [shared, setShared] = React.useState(false);
  return (
    <figure>
      <div role="group" aria-label="Show the work" className="mb-5 inline-flex border border-border">
        {[false, true].map((on) => (
          <button
            key={String(on)}
            type="button"
            aria-pressed={shared === on}
            onClick={() => setShared(on)}
            className={cn(
              "h-11 px-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              shared === on ? "bg-foreground text-background" : "text-muted hover:text-foreground",
            )}
          >
            {on ? "With a library" : "Without one"}
          </button>
        ))}
      </div>
      <ul className="grid gap-5 md:grid-cols-3">
        {pieces.map((piece, i) => {
          const look = shared ? house : piece.alone;
          const move = { transition: "background-color .5s, color .5s, border-radius .5s", transitionDelay: `${i * 90}ms` };
          return (
            <li key={piece.by} className="flex flex-col gap-3">
              <div className="flex flex-1 flex-col items-start p-7 motion-reduce:transition-none!" style={{ ...move, background: look.background, color: look.color, borderRadius: look.radius, fontFamily: look.font }}>
                <p className="text-xl leading-tight" style={{ fontWeight: look.weight }}>{piece.title}</p>
                <p className="mt-2 mb-8 leading-relaxed">{piece.text}</p>
                <span className="mt-auto px-4 py-2.5 text-sm motion-reduce:transition-none!" style={{ ...move, background: look.accent, color: look.on, borderRadius: `calc(${look.radius} * 0.7)`, fontWeight: look.weight }}>{piece.action}</span>
              </div>
              <p className="text-sm text-muted">{piece.by}</p>
            </li>
          );
        })}
      </ul>
      <figcaption className="sr-only" aria-live="polite">
        {shared ? "All three pieces share one set of colours, type and buttons." : "Each piece has its own colours, type and buttons."}
      </figcaption>
    </figure>
  );
}
