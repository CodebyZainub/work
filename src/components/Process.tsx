import { process } from "@/content/profile";
import { Section } from "./Section";

export function Process() {
  return (
    <Section id="process" title="How we work together">
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((step, i) => (
          <li key={step.title} className="border-t border-line pt-5">
            <h3 className="text-xl font-semibold">
              {i + 1}. {step.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
