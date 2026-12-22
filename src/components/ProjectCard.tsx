import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="group relative border-b border-line transition-colors hover:bg-panel">
      <div className="grid gap-3 py-8 transition-transform duration-300 motion-safe:group-hover:translate-x-4 md:grid-cols-[1fr_1.2fr] md:gap-10">
        <h3 className="text-2xl font-semibold transition-colors group-hover:text-amber sm:text-3xl">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <div className="pr-6">
          <p className="leading-relaxed">{project.summary}</p>
          <p className="mt-2 text-sm text-muted">{project.stack.join(", ")}</p>
        </div>
      </div>
    </li>
  );
}
