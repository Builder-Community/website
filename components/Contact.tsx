import type { Dictionary } from "@/content/types";
import { ArrowLink } from "./ArrowLink";
import { Section } from "./Section";

type ContactProps = {
  t: Dictionary["contact"];
  email: string;
};

// Kontakt: Die E-Mail-Adresse selbst ist der große Link. So sieht man sie sofort,
// kann sie antippen oder abschreiben. Der Betreff ist schon ausgefüllt.
export function Contact({ t, email }: ContactProps) {
  const mailto = (subject: string) =>
    `mailto:${email}?subject=${encodeURIComponent(subject)}`;

  return (
    // Direkt nach dem hellblauen Zitat: Die Farbe ist dort die Grenze, keine Linie nötig.
    <Section id="kontakt" kicker={t.kicker} title={t.title} divider={false}>
      <p className="max-w-text text-lead text-cream/85">{t.text}</p>
      <a
        href={mailto(t.questionSubject)}
        className="mt-8 inline-block font-display text-email font-bold text-(--link-color) underline decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-orange"
      >
        {email}
      </a>
      <div className="mt-3">
        <ArrowLink href={mailto(t.citySubject)}>{t.cityLink}</ArrowLink>
      </div>
    </Section>
  );
}
