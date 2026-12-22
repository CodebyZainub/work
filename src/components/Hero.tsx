import Link from "next/link";
import { profile } from "@/content/profile";
import { AgentRun } from "./AgentRun";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.1fr_1fr]">
      <div>
        <p className="text-lg text-muted">
          {profile.name}, {profile.role}
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.06] tracking-tight sm:text-6xl">
          {profile.headline}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/#contact"
            className="rounded-md bg-amber px-6 py-3 font-semibold text-ink transition-colors hover:bg-paper"
          >
            Hire me
          </Link>
          <Link
            href="/#projects"
            className="rounded-md border border-line px-6 py-3 font-semibold transition-colors hover:border-paper"
          >
            See projects
          </Link>
        </div>
      </div>
      <AgentRun />
    </section>
  );
}
