import { profile, skills } from "@/content/profile";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="max-w-prose space-y-4 text-lg leading-relaxed">
          {profile.about.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p className="text-base text-muted">{profile.location}</p>
        </div>
        <dl className="space-y-6">
          {skills.map((skill) => (
            <div key={skill.group} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
              <dt className="font-semibold">{skill.group}</dt>
              <dd className="text-muted">{skill.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
