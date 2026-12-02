import type { Dictionary } from "@/content/types";
import { Container } from "./Container";

type QuoteProps = {
  t: Dictionary["quote"];
};

// Das Thoreau-Zitat als Schlussgedanke nach den Fragen, auf Hellblau: das einzige
// farbige Band der Seite und damit ihr Hingucker. Hellblau und Navy sind beide
// kühle Töne und passen zusammen. Das Zitat beginnt an derselben linken Kante wie
// die Überschriften. Das öffnende Anführungszeichen hängt in den Rand (negativer
// Einzug der ersten Zeile), wie im Buchsatz.
export function Quote({ t }: QuoteProps) {
  return (
    <section aria-label={t.label} className="surface-sky">
      <Container className="grid reveal py-20 md:grid-cols-12 md:gap-x-10 md:py-32">
        <figure className="md:col-span-10 lg:col-span-9">
          <blockquote className="font-display text-quote font-bold text-balance">
            <p className="-indent-[0.4em]">{t.text}</p>
          </blockquote>
          <figcaption className="mt-8 text-sm font-semibold text-navy/70">
            — {t.author}, <cite>{t.source}</cite> ({t.year})
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
