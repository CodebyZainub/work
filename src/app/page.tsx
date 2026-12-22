import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { Services } from "@/components/Services";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Section id="projects" title="Projects">
        <ul className="border-t border-line">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ul>
      </Section>
      <Process />
      <About />
      <Contact />
    </>
  );
}
