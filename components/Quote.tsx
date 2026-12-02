import type { Dictionary } from "@/content/types";
import { BMark } from "./BMark";
import { Container } from "./Container";

type QuoteProps = {
  t: Dictionary["quote"];
};

// Das Thoreau-Zitat als Schlussgedanke nach den Fragen: eine hellblaue Karte auf
// der Navy-Seite, innerhalb der normalen Ränder und bündig mit den Überschriften.
// So ist das Hellblau ein Gegenstand auf der Seite wie die Einladungskarte und
// der Laptop, kein Fremdkörper über die ganze Breite. Oben rechts klebt der
// B-Sticker, leicht schräg, wie auf dem Laptop.
// Die Anführungszeichen sind Navy: Orange wäre auf Hellblau zu schwach (2,7:1).
// Das öffnende Zeichen hängt in den Rand (negativer Einzug der ersten Zeile).
export function Quote({ t }: QuoteProps) {
  return (
    <section aria-label={t.label} className="surface-navy">
      <Container className="reveal border-t border-cream/15 py-14 md:py-20">
        <figure className="relative rounded-[1rem] bg-sky px-6 py-12 text-navy sm:px-10 md:px-16 md:py-20">
          <span
            aria-hidden="true"
            className="absolute -top-6 -right-2 flex size-14 rotate-12 items-center justify-center rounded-full bg-cream md:-top-7 md:-right-4 md:size-16"
          >
            <BMark className="h-8 w-auto text-orange md:h-9" />
          </span>
          {/* Auf dem Desktop größer, damit das Zitat die breite Karte füllt */}
          <blockquote className="max-w-[44rem] font-display text-quote font-bold text-balance lg:max-w-none lg:text-[2.75rem] lg:leading-[1.15]">
            <p className="-indent-[0.4em]">
              {t.open}
              {t.text}
              {t.close}
            </p>
          </blockquote>
          <figcaption className="mt-8 text-sm font-semibold text-navy/70">
            {t.author}, <cite>{t.source}</cite> ({t.year})
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
