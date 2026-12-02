import type { Dictionary } from "@/content/types";
import { ArrowLink } from "./ArrowLink";
import { ButtonLink } from "./ButtonLink";
import { Container } from "./Container";

type HeroProps = {
  t: Dictionary["hero"];
  // Beginn, z. B. „ab 11 Uhr“ (aus campaign.ts formatiert)
  time: string;
  // Das Treffen für die Einladungskarte, z. B. label „Erstes Treffen“,
  // dateTime "2027-01-16", fullDate „Sa, 16. Januar“, month „JAN“, day „16“,
  // weekday „Samstag“
  meetup: {
    label: string;
    dateTime: string;
    fullDate: string;
    month: string;
    day: string;
    weekday: string;
  };
  whatsappUrl: string;
  instagramUrl: string;
};

// Der erste Bildschirm ist eine Einladung zum Treffen. Nach „Don't make me think“
// (Steve Krug) nutzt er eine bekannte Konvention: die Event-Karte, wie man sie von
// Meetup oder Luma kennt, mit Kalenderblatt, Uhrzeit, Ort und „Kostenlos“ direkt
// über dem Button. Dort entstehen die Zweifel, dort stehen die Antworten.
// Der Hero ist so hoch wie sein Inhalt: Auf großen Handys schaut die nächste
// Sektion herein, und niemand hält die Seite für zu Ende („falscher Boden“).
export function Hero({
  t,
  time,
  meetup,
  whatsappUrl,
  instagramUrl,
}: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="surface-navy">
      {/* Handy: alles untereinander. Desktop: Name und Satz links, die
          Einladung rechts, unten bündig. */}
      <Container className="pt-6 pb-14 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-12 lg:pt-20 lg:pb-28">
        <div className="lg:col-span-7">
          <p className="text-kicker font-semibold text-cream uppercase">
            {t.kicker}
          </p>
          <h1 id="hero-title" className="mt-3 text-display font-extrabold">
            {t.title}
          </h1>
          <p className="mt-5 max-w-text text-lead text-cream/85">{t.lead}</p>
        </div>

        <div className="mt-8 lg:col-span-5 lg:mt-0">
          {/* Einladungskarte: Kalenderblatt links, die Fakten rechts */}
          <div className="flex items-center gap-4 rounded-brand border border-cream/20 p-4">
            <p className="w-16 shrink-0 overflow-hidden rounded-brand bg-cream text-center text-navy">
              <span className="sr-only">{meetup.fullDate}</span>
              <span
                aria-hidden="true"
                className="block border-t-4 border-orange pt-1.5 text-[0.75rem] font-bold tracking-[0.14em]"
              >
                {meetup.month}
              </span>
              <span
                aria-hidden="true"
                className="block pb-2 font-display text-[2rem] leading-none font-extrabold"
              >
                {meetup.day}
              </span>
            </p>
            <div className="min-w-0 leading-snug">
              <p className="text-kicker font-semibold text-cream/60 uppercase">
                {meetup.label}
              </p>
              <p className="mt-1 font-semibold">
                <time dateTime={meetup.dateTime}>{meetup.weekday}</time>, {time}
              </p>
              <p className="text-cream/70">
                {t.city} · {t.venuePending}
              </p>
              <p className="text-cream/70">{t.free}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-col items-start gap-1">
            <ButtonLink href={whatsappUrl} className="w-full">
              {t.cta}
            </ButtonLink>
            <ArrowLink href={instagramUrl}>{t.instagram}</ArrowLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
