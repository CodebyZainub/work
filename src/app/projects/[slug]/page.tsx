import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";

type Props = PageProps<"/projects/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);
  if (!project) return {};
  const { title, summary: description } = project;
  return { title, description, openGraph: { title, description, type: "article" } };
}

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);
  if (!project) notFound();

  const parts = [
    { title: "The problem", text: project.problem },
    { title: "What I built", text: project.solution },
    { title: "The result", text: project.result },
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pt-20">
      <Link href="/#projects" className="text-amber underline-offset-4 hover:underline">
        All projects
      </Link>
      <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
        {project.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{project.summary}</p>

      <div className="mt-14 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1fr_18rem]">
        <div className="space-y-12">
          {parts.map((part) => (
            <section key={part.title}>
              <h2 className="text-2xl font-semibold">{part.title}</h2>
              <p className="mt-3 max-w-prose whitespace-pre-line leading-relaxed text-muted">
                {part.text}
              </p>
            </section>
          ))}
        </div>
        <aside className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold">Built with</h2>
            <ul className="mt-3 space-y-1 text-muted">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {project.links.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold">Links</h2>
              <ul className="mt-3 space-y-1">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-amber underline-offset-4 hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link
            href="/#contact"
            className="inline-block rounded-md bg-amber px-5 py-3 font-semibold text-ink transition-colors hover:bg-paper"
          >
            Discuss a similar project
          </Link>
        </aside>
      </div>
    </article>
  );
}
