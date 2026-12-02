import type { Metadata } from "next";
import { campaign } from "@/content/campaign";
import { links } from "@/content/links";
import type { Dictionary } from "@/content/types";
import {
  formatMeetupDay,
  formatShortDate,
  formatStartTime,
  type Locale,
} from "@/lib/format";
import { type CampaignState, localDateTime, type Meetup } from "@/lib/state";
import { About } from "./About";
import { Contact } from "./Contact";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { NextMeetup } from "./NextMeetup";
import { Placeholder } from "./Placeholder";
import { Quote } from "./Quote";
import { Steps } from "./Steps";
import { Teaser } from "./Teaser";
import { Why } from "./Why";

type HomeViewProps = {
  t: Dictionary;
  locale: Locale;
  state: CampaignState;
  meetup: Meetup;
};

// Die Startseite im jeweiligen Zustand der Kampagne.
// Was der Zustand nicht zeigt, wird gar nicht erst gerendert und steht deshalb
// weder im HTML noch im JavaScript. Im Teaser ist so z. B. der WhatsApp-Link
// noch nirgends zu finden.
export function HomeView({ t, locale, state, meetup }: HomeViewProps) {
  if (state === "placeholder") return <Placeholder legal={t.legal} />;

  if (state === "teaser") {
    return (
      <Teaser
        t={t.teaser}
        legal={t.legal}
        date={{
          label: formatShortDate(campaign.launchAt, locale),
          dateTime: localDateTime(
            new Date(campaign.launchAt),
            campaign.timeZone,
          ).date,
        }}
        instagramUrl={links.instagram}
      />
    );
  }

  const time = formatStartTime(campaign.weekly.start, locale);
  const meetupLabel = meetup.isFirst ? t.hero.firstMeetup : t.hero.nextMeetup;

  // Reihenfolge der Seite: was, wie, warum, Zitat, Fragen, dann noch einmal das
  // Treffen mit Button und zum Schluss Kontakt. Die Flächen wechseln dabei:
  // Navy, Creme, Navy, Hellblau, Creme, Navy.
  return (
    <>
      {/* Ohne languageNav kein Sprachumschalter: Den gibt es erst wieder,
          wenn die englische Seite (/en) gebaut ist. Sonst führt „EN“ ins Leere. */}
      <Header locale={locale} stamp />
      <main id="inhalt">
        <Hero
          t={t.hero}
          time={time}
          meetup={{
            label: meetupLabel,
            day: formatMeetupDay(meetup.date, locale),
          }}
          whatsappUrl={links.whatsapp}
          instagramUrl={links.instagram}
        />
        <About t={t.about} />
        <Steps t={t.steps} time={time} />
        <Why t={t.why} />
        <Quote t={t.quote} />
        <Faq t={t.faq} />
        <NextMeetup
          label={meetupLabel}
          date={{
            // Mittags UTC: So bleibt es in jeder Zeitzone derselbe Kalendertag.
            label: formatShortDate(`${meetup.date}T12:00:00Z`, locale),
            dateTime: meetup.date,
          }}
          when={`${t.meetup.weekday}, ${time}`}
          where={`${t.hero.city} · ${t.hero.venuePending}`}
          afterwards={t.meetup.afterwards}
          cta={t.hero.cta}
          whatsappUrl={links.whatsapp}
        />
        <Contact t={t.contact} email={links.email} />
      </main>
      <Footer
        t={t.footer}
        legal={t.legal}
        instagramUrl={links.instagram}
        whatsappUrl={links.whatsapp}
      />
    </>
  );
}

// Seitentitel und Beschreibung je Zustand. Im Teaser z. B.
// „Munich Builder Community · 01.01.“ und „Etwas startet in München.“
export function homeMetadata(
  t: Dictionary,
  locale: Locale,
  state: CampaignState,
): Metadata {
  if (state === "placeholder") {
    return { title: "builder.community", robots: { index: false } };
  }
  if (state === "teaser") {
    return {
      title: t.meta.teaserTitle(formatShortDate(campaign.launchAt, locale)),
      description: t.meta.teaserDescription,
    };
  }
  return {
    title: t.meta.title,
    description: t.meta.description(
      formatStartTime(campaign.weekly.start, locale),
    ),
  };
}
