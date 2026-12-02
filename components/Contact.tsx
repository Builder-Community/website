import type { Dictionary } from "@/content/types";
import { ArrowLink } from "./ArrowLink";
import { Container } from "./Container";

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
    <section
      id="kontakt"
      aria-labelledby="kontakt-titel"
      className="surface-navy"
    >
      <Container className="grid reveal gap-8 border-t border-cream/15 py-20 md:grid-cols-12 md:gap-x-10 md:py-28">
        <h2
          id="kontakt-titel"
          className="text-heading font-extrabold md:col-span-5"
        >
          {t.title}
        </h2>
        <div className="md:col-span-7">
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
        </div>
      </Container>
    </section>
  );
}
