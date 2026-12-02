import type { Dictionary } from "@/content/types";
import { Container } from "./Container";

type QuoteProps = {
  t: Dictionary["quote"];
};

// Das Thoreau-Zitat als Schlussgedanke nach den Fragen. Es steht auf Navy wie
// alles andere und hebt sich nur durch die große Schrift und die orangen
// Anführungszeichen ab (Orange auf Navy ist als große Schrift gut lesbar).
// Das öffnende Zeichen hängt in den Rand (negativer Einzug der ersten Zeile),
// wie im Buchsatz.
export function Quote({ t }: QuoteProps) {
  return (
    <section aria-label={t.label} className="surface-navy">
      <Container className="grid reveal border-t border-cream/15 py-20 md:grid-cols-12 md:gap-x-10 md:py-32">
        <figure className="md:col-span-10 lg:col-span-9">
          <blockquote className="font-display text-quote font-bold text-balance">
            <p className="-indent-[0.4em]">
              <span className="text-orange">{t.open}</span>
              {t.text}
              <span className="text-orange">{t.close}</span>
            </p>
          </blockquote>
          <figcaption className="mt-8 text-sm font-semibold text-cream/60">
            {t.author}, <cite>{t.source}</cite> ({t.year})
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
