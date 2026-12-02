import type { ReactNode } from "react";
import { Container } from "./Container";

type KickerProps = {
  children: ReactNode;
};

// Kleine Zeile in Versalien über einer Überschrift, mit einem kurzen orangen
// Strich davor. Der Strich ist reine Grafik und ein wiederkehrendes Erkennungszeichen.
export function Kicker({ children }: KickerProps) {
  return (
    <p className="flex items-center gap-3 text-kicker font-semibold uppercase">
      <span aria-hidden="true" className="h-0.5 w-6 shrink-0 bg-orange" />
      {children}
    </p>
  );
}

type SectionProps = {
  // Anker in der Adresse (z. B. #ablauf) und Grundlage für die ID der Überschrift
  id: string;
  kicker: string;
  title: string;
  // Feine Linie oben als Grenze zum Abschnitt davor. Nur direkt nach dem
  // hellblauen Zitat entfällt sie, dort ist die Farbe selbst die Grenze.
  divider?: boolean;
  children: ReactNode;
};

// Grundgerüst der Abschnitte. Navy ist die Grundfarbe der Marke, wie im Hero, im
// Teaser und auf Instagram, und bleibt über die ganze Seite gleich. Nach „Don't
// make me think“ (Steve Krug) braucht jeder Bereich eine klare Grenze und eine
// klare Überschrift: Das leisten die feine Linie und die immer gleiche Kopfzeile.
// Auf dem Handy steht die Überschrift über dem Inhalt, ab Tablet links daneben.
// Abstände: oben und unten je 56px (Desktop 80px), mit der Linie in der Mitte.
export function Section({
  id,
  kicker,
  title,
  divider = true,
  children,
}: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titel`} className="surface-navy">
      <Container
        className={`grid reveal gap-8 py-14 md:grid-cols-12 md:gap-x-10 md:py-20 ${
          divider ? "border-t border-cream/15" : ""
        }`}
      >
        <header className="md:col-span-5">
          <Kicker>{kicker}</Kicker>
          <h2 id={`${id}-titel`} className="mt-4 text-heading font-extrabold">
            {title}
          </h2>
        </header>
        <div className="md:col-span-7">{children}</div>
      </Container>
    </section>
  );
}
