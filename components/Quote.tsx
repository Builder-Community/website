import type { Dictionary } from "@/content/types";
import { Container } from "./Container";

type QuoteProps = {
  t: Dictionary["quote"];
};

// Das Thoreau-Zitat auf Hellblau. Es greift den Gedanken aus „Warum jetzt?“ auf.
// Das öffnende Anführungszeichen hängt links in den Rand (negativer Einzug der
// ersten Zeile). So steht der Text selbst bündig, wie im Buchsatz.
export function Quote({ t }: QuoteProps) {
  return (
    <section aria-label={t.label} className="surface-sky">
      <Container className="reveal py-24 md:py-36">
        <figure className="mx-auto max-w-[46rem]">
          <blockquote className="font-display text-quote font-bold text-balance">
            <p className="-indent-[0.4em]">{t.text}</p>
          </blockquote>
          <figcaption className="mt-8 text-sm font-semibold">
            — {t.author}, <cite>{t.source}</cite> ({t.year})
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
