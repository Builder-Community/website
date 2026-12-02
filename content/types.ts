// Gemeinsamer Typ für alle Sprachen. Fehlt in einer Sprache ein Text,
// meldet TypeScript beim Build einen Fehler.
// Daten und Uhrzeiten stehen nie in den Texten, sondern kommen aus
// content/campaign.ts und werden eingesetzt (z. B. description(time)).
export type Dictionary = {
  meta: {
    // Seitentitel und Beschreibung für Suchmaschinen und Linkvorschauen
    title: string;
    description: (time: string) => string;
    teaserTitle: (date: string) => string;
    teaserDescription: string;
  };
  header: {
    // Name der Sprachnavigation für Screenreader
    languageNav: string;
  };
  hero: {
    kicker: string;
    title: string;
    lead: string;
    whenLabel: string;
    whereLabel: string;
    weekly: string;
    // „Wo“ in zwei Zeilen: Stadt, darunter der Hinweis, dass der Ort noch folgt
    city: string;
    venuePending: string;
    firstMeetup: string;
    nextMeetup: string;
    cta: string;
    instagram: string;
  };
  about: {
    kicker: string;
    title: string;
    text: string;
    examplesLabel: string;
    // Das letzte Beispiel erscheint gestrichelt, wie ein Platzhalter
    examples: string[];
  };
  steps: {
    kicker: string;
    title: string;
    // Der Beginn wird eingesetzt, z. B. arrive.text("ab 11 Uhr")
    arrive: { title: string; text: (time: string) => string };
    talk: { title: string; text: string };
    build: { title: string; text: string };
  };
  why: {
    kicker: string;
    title: string;
    // Der erste Absatz steht größer, darunter die übrigen
    intro: string;
    paragraphs: string[];
  };
  quote: {
    // Name des Abschnitts für Screenreader
    label: string;
    text: string;
    author: string;
    source: string;
    year: string;
  };
  faq: {
    kicker: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  meetup: {
    weekday: string;
    afterwards: string;
  };
  contact: {
    title: string;
    text: string;
    // Betreffzeilen der E-Mails
    questionSubject: string;
    citySubject: string;
    cityLink: string;
  };
  footer: {
    // Name der Navigation für Screenreader
    nav: string;
    madeIn: string;
  };
  teaser: {
    title: string;
    subline: string;
    follow: string;
    // Kleine Zeile über dem großen Datum: „Wir verraten alles am“ + „08.11.“
    revealLabel: string;
  };
  legal: {
    // Name der Navigation für Screenreader
    nav: string;
    imprint: string;
    privacy: string;
  };
};
