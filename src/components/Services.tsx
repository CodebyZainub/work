import { services } from "@/content/profile";
import { Section } from "./Section";

export function Services() {
  return (
    <Section id="services" title="What I can build for you">
      <dl className="grid gap-x-16 gap-y-10 sm:grid-cols-2">
        {services.map((service) => (
          <div key={service.title}>
            <dt className="font-display text-xl font-semibold">{service.title}</dt>
            <dd className="mt-2 max-w-prose leading-relaxed text-muted">{service.description}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
