import type { Dictionary } from "@/content/types";
import { Section } from "./Section";

type WhyProps = {
  t: Dictionary["why"];
};

// Warum jetzt: der Gedanke hinter der Community. Der erste Absatz steht größer
// in der Überschriftenschrift, wie die Einleitung eines Magazinartikels.
export function Why({ t }: WhyProps) {
  return (
    <Section
      id="warum"
      surface="cream"
      kicker={t.kicker}
      title={t.title}
      divider
    >
      <p className="font-display text-quote font-medium text-pretty">
        {t.intro}
      </p>
      <div className="mt-8 max-w-text space-y-5 text-lead">
        {t.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
