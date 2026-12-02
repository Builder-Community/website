import Link from "next/link";
import type { Dictionary } from "@/content/types";
import { BMark } from "./BMark";
import { Container } from "./Container";

type FooterProps = {
  t: Dictionary["footer"];
  legal: Dictionary["legal"];
  instagramUrl: string;
  whatsappUrl: string;
};

const linkClass = "inline-flex min-h-11 items-center hover:text-sky";

// Fußzeile: Marke, Kanäle, Impressum und Datenschutz.
export function Footer({ t, legal, instagramUrl, whatsappUrl }: FooterProps) {
  return (
    <footer className="surface-navy pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <Container className="flex flex-col gap-4 border-t border-cream/15 pt-8 md:flex-row md:items-center md:justify-between">
        {/* Link statt <a>: Next.js lädt die Startseite dann ohne kompletten Neuaufbau */}
        <Link
          href="/"
          className="-ml-1 flex min-h-11 items-center gap-2.5 self-start rounded-brand pr-2 pl-1 font-display font-bold"
        >
          <BMark className="h-7 w-auto text-orange" />
          builder.community
        </Link>
        <nav aria-label={t.nav}>
          <ul className="flex flex-wrap gap-x-5 text-sm text-cream/70">
            <li>
              <a href={instagramUrl} className={linkClass}>
                Instagram
              </a>
            </li>
            <li>
              <a href={whatsappUrl} className={linkClass}>
                WhatsApp
              </a>
            </li>
            <li>
              <a href="/impressum" className={linkClass}>
                {legal.imprint}
              </a>
            </li>
            <li>
              <a href="/datenschutz" className={linkClass}>
                {legal.privacy}
              </a>
            </li>
          </ul>
        </nav>
      </Container>
      <Container>
        <p className="mt-4 text-sm text-cream/55">{t.madeIn}</p>
      </Container>
    </footer>
  );
}
