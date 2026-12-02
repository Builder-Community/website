import type { ReactNode } from "react";
import { Container } from "./Container";

// Die Seite ist gebaut wie ein Buch mit dunklem Einband: Navy oben (Hero) und
// unten (Zitat, Kontakt, Fußzeile), dazwischen durchgehend Creme. Hellblau ist
// keine Fläche mehr, nur noch Farbe für Links und Fokus auf Navy.
const surfaces = {
  navy: "surface-navy",
  cream: "surface-cream",
} as const;

type KickerProps = {
  children: ReactNode;
};

// Kleine Zeile in Versalien über einer Überschrift, mit einem kurzen orangen
// Strich davor. Der Strich ist reine Grafik: Orange auf Creme wäre als Schrift
// zu schwach (3:1), als Linie ist es in Ordnung.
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
  surface: keyof typeof surfaces;
  kicker: string;
  title: string;
  // Feine Linie oben, wenn der Abschnitt vorher dieselbe Fläche hat
  divider?: boolean;
  children: ReactNode;
};

// Grundgerüst der Abschnitte: Fläche, Abstände und Überschrift sind überall gleich.
// Auf dem Handy steht die Überschrift über dem Inhalt. Ab Tablet steht sie links
// und der Inhalt rechts, wie in einem Magazin.
// Abstände: oben und unten je 56px (Desktop 80px). Zwischen zwei Abschnitten
// liegen so rund 110px (Desktop 160px), mit der feinen Linie genau in der Mitte.
export function Section({
  id,
  surface,
  kicker,
  title,
  divider = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titel`}
      className={surfaces[surface]}
    >
      <Container
        className={`grid reveal gap-8 py-14 md:grid-cols-12 md:gap-x-10 md:py-20 ${
          divider ? "border-t border-current/15" : ""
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
