import type { Dictionary } from "@/content/types";
import { Section } from "./Section";

type FaqProps = {
  t: Dictionary["faq"];
};

// Fragen & Antworten zum Aufklappen. <details> und <summary> sind fertige
// HTML-Bausteine: per Tastatur bedienbar, für Screenreader verständlich und
// ganz ohne JavaScript. Das „+“ dreht sich beim Öffnen zum „×“.
export function Faq({ t }: FaqProps) {
  return (
    <Section
      id="fragen"
      surface="cream"
      kicker={t.kicker}
      title={t.title}
      divider
    >
      <div className="border-t border-ink/15">
        {t.items.map((item) => (
          <details key={item.question} className="group border-b border-ink/15">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                aria-hidden="true"
                className="font-display text-2xl leading-none transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-text pr-10 pb-5 text-ink/80">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
