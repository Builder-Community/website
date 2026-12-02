import type { Dictionary } from "@/content/types";
import { BMark } from "./BMark";
import { Section } from "./Section";

// Sticker in verschiedenen Farben, Formen und Drehungen, wie auf einem echten
// Laptop. Orange nur mit großer, fetter Schrift: Navy auf Orange ist erst ab
// 19px fett gut lesbar (4,3:1).
const stickers = [
  "-rotate-6 bg-cream font-display font-bold text-navy",
  "rotate-3 rounded-full bg-sky font-display font-bold text-navy",
  "-rotate-2 bg-orange font-display text-xl font-extrabold text-navy",
  "rotate-6 border-2 border-cream font-display font-bold",
  "-rotate-3 bg-sky font-display font-bold text-navy",
  "rotate-2 rounded-full bg-cream font-display font-bold text-navy",
  "-rotate-1 border-2 border-sky font-display font-bold text-sky",
];

// Das letzte Beispiel („etwas, das noch keinen Namen hat“) ist gestrichelt,
// wie ein Platzhalter für die eigene Idee. Etwas kleiner, damit der lange Text
// auch auf schmalen Handys in eine Zeile passt.
const placeholderSticker =
  "rotate-1 border-2 border-dashed border-cream/50 text-sm font-semibold text-cream/80";

type AboutProps = {
  t: Dictionary["about"];
};

// Worum es geht, gezeigt statt erklärt: ein Laptopdeckel, beklebt mit den
// Projekt-Beispielen und dem B-Sticker der Community. In einer Sekunde ist klar:
// Hier geht es um eigene Projekte aller Art, nicht nur um Technik.
export function About({ t }: AboutProps) {
  const lastIndex = t.examples.length - 1;
  return (
    <Section id="worum-es-geht" kicker={t.kicker} title={t.title}>
      <figure>
        {/* Der Deckel, von hinten gesehen */}
        <div className="flex min-h-64 items-center justify-center rounded-[1rem] border-2 border-cream/15 bg-cream/[0.04] px-3 py-8 sm:px-5">
          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-4">
            {/* Der B-Sticker der Community, reine Dekoration */}
            <li
              aria-hidden="true"
              className="flex size-14 -rotate-12 items-center justify-center rounded-full bg-cream"
            >
              <BMark className="h-8 w-auto text-orange" />
            </li>
            {t.examples.map((example, index) => (
              <li
                key={example}
                className={`rounded-brand px-3.5 py-2 ${
                  index === lastIndex
                    ? placeholderSticker
                    : stickers[index % stickers.length]
                }`}
              >
                {example}
              </li>
            ))}
          </ul>
        </div>
        {/* Die Unterkante des Laptops */}
        <div
          aria-hidden="true"
          className="mx-4 h-2 rounded-b-brand bg-cream/15"
        />
        <figcaption className="mt-3 text-sm text-cream/60">
          {t.examplesLabel}
        </figcaption>
      </figure>
      <p className="mt-10 max-w-text text-lead text-cream/85">
        <strong className="font-semibold text-cream">{t.lead}</strong> {t.text}
      </p>
    </Section>
  );
}
