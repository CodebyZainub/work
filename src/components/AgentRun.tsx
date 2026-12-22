"use client";

import { motion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

const steps = [
  { kind: "Brief", text: "Answer new support emails. Check with me before any refund." },
  { kind: "Plan", text: "Read the email, find the policy, draft a reply." },
  { kind: "Tool", text: 'search_docs("late delivery policy")', code: true },
  { kind: "Tool", text: "draft_reply(ticket)", code: true },
  { kind: "Check", text: "The customer wants a refund, so a person decides." },
  { kind: "Done", text: "Draft saved and waiting for your approval." },
];

const STEP_MS = 1100;
const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function AgentRun() {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
  const [active, setActive] = useState(0);
  const current = reduced ? steps.length : active;
  const finished = current >= steps.length;

  useEffect(() => {
    if (finished) return;
    const timer = setTimeout(() => setActive((n) => n + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, finished]);

  return (
    <figure className="rounded-xl border border-line bg-panel p-5 sm:p-7">
      <figcaption className="flex min-h-8 items-center justify-between gap-4 text-sm text-muted">
        <span>Example of an agent at work</span>
        {finished && !reduced && (
          <button
            type="button"
            onClick={() => setActive(0)}
            className="cursor-pointer rounded px-2 py-1 text-amber underline-offset-4 hover:underline"
          >
            Replay
          </button>
        )}
      </figcaption>
      <ol className="relative mt-5 space-y-5">
        <span aria-hidden className="absolute bottom-3 left-[5px] top-3 w-px bg-line" />
        <motion.span
          aria-hidden
          className="absolute bottom-3 left-[5px] top-3 w-px origin-top bg-amber"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: Math.min(current / (steps.length - 1), 1) }}
          transition={{ duration: 0.6 }}
        />
        {steps.map((step, i) => (
          <li key={i} className="relative grid grid-cols-[11px_3.5rem_1fr] items-baseline gap-x-3">
            <motion.span
              aria-hidden
              className={`relative size-[11px] self-start rounded-full border-2 mt-1.5 transition-colors duration-300 ${
                i <= current ? "border-amber" : "border-line"
              } ${i < current ? "bg-amber" : "bg-panel"}`}
              animate={{ scale: i === current ? 1.45 : 1 }}
            />
            <span className={`text-sm transition-colors ${i === current ? "text-amber" : "text-muted"}`}>
              {step.kind}
            </span>
            <span
              className={`min-w-0 break-words transition-colors duration-300 ${step.code ? "font-mono text-sm" : ""} ${
                i <= current ? "text-paper" : "text-muted"
              }`}
            >
              {step.text}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
