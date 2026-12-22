import type { ReactNode } from "react";
import { Reveal } from "./Motion";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <h2 id={`${id}-title`} className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}
