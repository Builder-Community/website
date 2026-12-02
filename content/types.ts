// Gemeinsamer Typ für alle Sprachen. Fehlt in einer Sprache ein Text,
// meldet TypeScript beim Build einen Fehler.
// Daten und Uhrzeiten stehen nie in den Texten, sondern kommen aus
// content/campaign.ts und werden eingesetzt (z. B. description(meetup)).
export type Dictionary = {
  meta: {
    // Seitentitel und Beschreibung für Suchmaschinen und Linkvorschauen.
    // description bekommt das Treffen, z. B. „Erstes Treffen: Sa, 16. Januar, ab 11 Uhr“
    title: string;
    description: (meetup: string) => string;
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
    // Ort auf der Einladungskarte: Stadt und der Hinweis, dass der Ort noch folgt
    city: string;
    venuePending: string;
    firstMeetup: string;
    nextMeetup: string;
    cta: string;
    // Kleine Zeile unter dem Button, gegen die häufigsten Zweifel
    free: string;
    instagram: string;
  };
  about: {
    kicker: string;
    title: string;
    // Fett gesetzter erster Satz des Absatzes
    lead: string;
    text: string;
    // Unsichtbare Beschriftung der Sticker für Screenreader
    examplesLabel: string;
    // Das letzte Beispiel („Dein Projekt“) erscheint gestrichelt, wie ein Platzhalter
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
    // Anführungszeichen der Sprache; sie werden orange hervorgehoben
    open: string;
    close: string;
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
  contact: {
    kicker: string;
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
