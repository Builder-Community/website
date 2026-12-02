import type { Dictionary } from "@/content/types";
import { Section } from "./Section";

// Die Projekt-Beispiele als Sticker, wie auf einem Laptop: leicht und
// unterschiedlich gedreht, abwechselnd gefüllt und umrandet, alles in Navy.
// Alle haben einen Rand, damit gefüllte und umrandete gleich groß sind.
const stickers = [
  "-rotate-2 border-navy bg-navy text-cream",
  "rotate-1 border-navy text-navy",
  "-rotate-1 border-navy bg-navy text-cream",
  "rotate-2 border-navy text-navy",
];

// Das letzte Beispiel („etwas, das noch keinen Namen hat“) ist gestrichelt,
// wie ein Platzhalter für die eigene Idee.
const placeholderSticker = "rotate-1 border-dashed border-navy/40";

type AboutProps = {
  t: Dictionary["about"];
};

// Worum es geht: die Haltung und Beispiele, woran gebaut wird.
export function About({ t }: AboutProps) {
  const lastIndex = t.examples.length - 1;
  return (
    <Section
      id="worum-es-geht"
      surface="cream"
      kicker={t.kicker}
      title={t.title}
    >
      <p className="max-w-text text-lead">{t.text}</p>
      <p className="mt-10 font-semibold">{t.examplesLabel}</p>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {t.examples.map((example, index) => (
          <li
            key={example}
            className={`rounded-brand border-2 px-3.5 py-2 text-[0.9375rem] font-semibold ${
              index === lastIndex
                ? placeholderSticker
                : stickers[index % stickers.length]
            }`}
          >
            {example}
          </li>
        ))}
      </ul>
    </Section>
  );
}
