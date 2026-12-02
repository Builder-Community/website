import type { ReactNode } from "react";
import { NBSP } from "@/lib/format";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

// Ruhiger Zweitlink mit Pfeil, z. B. „Instagram ansehen →“.
// Die Farbe kommt aus der Fläche (--link-color), die Höhe von 44px macht ihn gut antippbar.
// Der Pfeil hängt mit einem geschützten Leerzeichen am letzten Wort: Bricht ein
// langer Text um, wandert er mit in die zweite Zeile, statt allein am Rand zu stehen.
export function ArrowLink({ href, children, className = "" }: ArrowLinkProps) {
  return (
    <a
      href={href}
      className={`group inline-block min-h-11 py-2.5 font-semibold text-(--link-color) underline-offset-4 hover:underline ${className}`}
    >
      {children}
      {NBSP}
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-150 ease-out group-hover:translate-x-0.5"
      >
        →
      </span>
    </a>
  );
}
