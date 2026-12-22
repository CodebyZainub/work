import { contacts, profile } from "@/content/profile";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" title="Tell me what you want to automate">
      <p className="max-w-prose text-lg leading-relaxed text-muted">
        A few lines about the task and the tools you use today is enough to start.
      </p>
      <p className="mt-2 text-muted">{profile.availability}</p>
      <dl className="mt-10 grid gap-8 sm:grid-cols-2">
        {contacts.map((contact) => (
          <div key={contact.label}>
            <dt className="text-muted">{contact.label}</dt>
            <dd className="mt-1 break-words font-display text-xl font-semibold">
              {contact.href ? (
                <a href={contact.href} className="text-amber underline-offset-4 hover:underline">
                  {contact.text}
                </a>
              ) : (
                contact.text
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
