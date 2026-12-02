import type { Dictionary } from "@/content/types";
import { Section } from "./Section";

type StepsProps = {
  t: Dictionary["steps"];
  // Beginn, z. B. „ab 11 Uhr“ (aus campaign.ts formatiert)
  time: string;
};

// So läuft ein Samstag, als Zeitlinie: drei Stationen eines Vormittags, verbunden
// durch eine Linie. Was nacheinander passiert, sieht man so sofort als Abfolge.
// Die Kreise sind orange mit Navy-Ziffer: als große, fette Schrift gut lesbar.
export function Steps({ t, time }: StepsProps) {
  const steps = [
    { title: t.arrive.title, text: t.arrive.text(time) },
    { title: t.talk.title, text: t.talk.text },
    { title: t.build.title, text: t.build.text },
  ];
  const lastIndex = steps.length - 1;

  return (
    <Section id="ablauf" kicker={t.kicker} title={t.title}>
      <ol>
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="relative grid grid-cols-[2.75rem_1fr] gap-x-5 pb-10 last:pb-0"
          >
            {/* Die Linie zur nächsten Station */}
            {index < lastIndex && (
              <span
                aria-hidden="true"
                className="absolute top-12 bottom-1 left-[1.375rem] w-0.5 -translate-x-1/2 bg-cream/20"
              />
            )}
            {/* Die Ziffer ist Gestaltung; die Reihenfolge kennt die Liste (ol) selbst */}
            <span
              aria-hidden="true"
              className="flex size-11 items-center justify-center rounded-full bg-orange font-display text-xl font-extrabold text-navy"
            >
              {index + 1}
            </span>
            <div className="pt-2">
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
