import type { Dictionary } from "@/content/types";
import { Section } from "./Section";

type StepsProps = {
  t: Dictionary["steps"];
  // Beginn, z. B. „ab 11 Uhr“ (aus campaign.ts formatiert)
  time: string;
};

// So läuft ein Samstag: drei Schritte mit großen Ziffern, getrennt durch feine Linien.
// Die Ziffern sind orange: Auf Navy ist das ab 24px erlaubt (4,3:1), und sie
// bringen Farbe in den Abschnitt.
export function Steps({ t, time }: StepsProps) {
  const steps = [
    { title: t.arrive.title, text: t.arrive.text(time) },
    { title: t.talk.title, text: t.talk.text },
    { title: t.build.title, text: t.build.text },
  ];
  return (
    <Section id="ablauf" kicker={t.kicker} title={t.title}>
      <ol className="grid gap-10">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[4.5rem_1fr] gap-x-4 border-t border-cream/15 pt-6 md:grid-cols-[6rem_1fr]"
          >
            {/* Die Ziffer ist Gestaltung; die Reihenfolge kennt die Liste (ol) selbst */}
            <span
              aria-hidden="true"
              className="font-display text-step font-extrabold text-orange"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-display text-[1.375rem] leading-tight font-bold">
                {step.title}
              </h3>
              <p className="mt-2 max-w-text text-cream/75">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
