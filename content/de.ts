import "server-only";
import type { Dictionary } from "./types";

// Alle deutschen Texte. Inhaltlich wie im Brief; sprachlich darf geschliffen werden.
// Daten und Uhrzeiten stehen nicht hier, sondern in campaign.ts.
export const de: Dictionary = {
  meta: {
    title: "Side Project Saturday · Munich Builder Community",
    description: (meetup) =>
      `${meetup} in München. Kaffee, Austausch und Zeit für eigene Projekte. Kostenlos, ohne Anmeldung.`,
    teaserTitle: (date) => `Munich Builder Community · ${date}`,
    teaserDescription: "Etwas startet in München.",
  },
  header: {
    languageNav: "Sprache",
  },
  hero: {
    kicker: "Side Project Saturday",
    // Name der Community: englisch wie der Instagram-Account @munich.builders,
    // passend zu „builder.community“ und „Side Project Saturday“
    title: "Munich Builder Community",
    // Bewusst ohne Rhythmus („einmal pro Woche“): Wie oft es nach dem ersten
    // Treffen weitergeht, ist noch offen.
    lead: "Wir treffen uns, um mit unseren eigenen Projekten München, Deutschland und die Welt ein Stück besser zu machen.",
    city: "München",
    // Bewusst kein Stadtteil: Solange der Ort nicht feststeht, soll niemand
    // nach einem bestimmten Café suchen.
    venuePending: "Ort folgt in Kürze",
    firstMeetup: "Erstes Treffen",
    nextMeetup: "Nächstes Treffen",
    cta: "WhatsApp-Community beitreten",
    free: "Kostenlos · ohne Anmeldung",
    instagram: "Instagram ansehen",
  },
  about: {
    kicker: "Worum es geht",
    // Johannes' Satz aus dem Teaser: beantwortet sofort „Ist das was für mich?“
    title: "Für alle, die eine Idee zum Leben erwecken wollen.",
    lead: "Gemeinsam sind wir stärker.",
    text: "Wir bauen an Dingen, die uns begeistern, und schaffen damit einen Mehrwert für unsere Zukunft und die Gemeinschaft. Dafür musst du nichts mit Code am Hut haben. Du brauchst nur den inneren Antrieb, eine Idee zum Leben zu erwecken – das Umfeld, das dich dabei unterstützt, findest du hier. Denn der Austausch ist das, was Ideen wirklich weiterbringt.",
    examplesLabel: "Woran hier gebaut wird, zum Beispiel",
    examples: [
      "App",
      "Run Club",
      "Podcast",
      "Startup",
      "Kunstprojekt",
      "Verein",
      "Event-Reihe",
      "etwas, das noch keinen Namen hat",
    ],
  },
  steps: {
    kicker: "Ablauf",
    title: "So läuft ein Samstag",
    arrive: {
      title: "Ankommen & Kaffee",
      text: (time) => `Los geht’s ${time}. Bestell dir was und setz dich dazu.`,
    },
    talk: {
      title: "Über Projekte reden",
      text: "Alle erzählen kurz, woran sie gerade arbeiten. Fragen, Feedback, Kontakte.",
    },
    build: {
      title: "Gemeinsam weiterbauen",
      text: "Wer mag, bleibt und arbeitet am eigenen Projekt weiter, neben Leuten, die dasselbe tun.",
    },
  },
  why: {
    kicker: "Hintergrund",
    title: "Warum jetzt?",
    intro:
      "Die Munich Builder Community ist aus einer Überzeugung entstanden: Wo andere Stillstand sehen, ist Raum zum Gestalten. Es braucht nur den Mut, anzufangen.",
    paragraphs: [
      "Was können wir jetzt beitragen, um München, Deutschland, Europa und die Welt ein Stück besser zu machen? Wir glauben: Es braucht umso mehr Menschen, die ihre Träume verwirklichen. Denn wenn dir etwas wirklich wichtig ist, setzt du Energie frei, die sonst vielleicht nie ihr volles Potenzial entfalten würde. Genau daraus entstehen die Erfolge, die Deutschland jetzt braucht.",
      "Ob Schauspielerin, Astronaut, Gründerin oder etwas ganz anderes: Jetzt ist die beste Zeit, unsere Träume gemeinsam voranzubringen – und die Welt auf unsere eigene Art ein kleines bisschen besser zu machen.",
    ],
  },
  quote: {
    label: "Zitat",
    // Quelle geprüft: Schlusskapitel von „Walden“. Wird oft anderen zugeschrieben.
    // Mit den Anführungszeichen der Sprache: „…“ auf Deutsch, “…” auf Englisch
    text: "„Wenn man vertrauensvoll in Richtung seiner Träume voranschreitet und sich bemüht, das Leben zu verwirklichen, das man sich vorstellt, werden sich Erfolge einstellen, die man in gewöhnlichen Stunden nicht für möglich hielt.“",
    author: "Henry David Thoreau",
    source: "Walden",
    year: "1854",
  },
  faq: {
    kicker: "Fragen & Antworten",
    title: "Gut zu wissen",
    items: [
      {
        question: "Muss ich mich anmelden?",
        answer:
          "Nein, komm einfach vorbei. In der WhatsApp-Community erfährst du, wenn sich etwas ändert.",
      },
      {
        question: "Was kostet das?",
        answer: "Nichts. Nur deinen Kaffee zahlst du selbst.",
      },
      {
        // Sobald der Ort feststeht, hier und bei hero.venuePending anpassen.
        question: "Wo genau findet es statt?",
        answer:
          "In einem Café in München. Den genauen Ort geben wir bald bekannt, zuerst in der WhatsApp-Community und auf Instagram.",
      },
      {
        question: "Brauche ich schon ein Projekt?",
        answer:
          "Nein. Eine Idee reicht, oder einfach Neugier. Manche Projekte entstehen erst am Tisch.",
      },
      {
        question: "Ist das nur was für Tech-Leute?",
        answer:
          "Nein. Ob App, Run Club, Podcast oder Verein: Es geht darum, eine Idee umzusetzen, nicht um Technik.",
      },
      {
        question: "Ich kenne dort niemanden. Ist das komisch?",
        answer:
          "Überhaupt nicht, beim ersten Mal geht es fast allen so. Am Anfang erzählt jede Person kurz, woran sie gerade arbeitet. So kommt man schnell ins Gespräch.",
      },
      {
        question: "Was soll ich mitbringen?",
        answer:
          "Offenheit für die Ideen anderer und Lust, dich inspirieren zu lassen. Wenn du an deinem Projekt arbeiten willst, nimm Laptop oder Notizbuch mit.",
      },
      {
        question: "Wie lange geht ein Treffen?",
        answer:
          "Ein festes Ende gibt es nicht. Komm, wann du kannst, und geh, wann du musst.",
      },
      {
        question: "In welcher Sprache läuft das?",
        answer: "Deutsch und Englisch, je nachdem, wer am Tisch sitzt.",
      },
      {
        question: "Kann ich Freunde mitbringen?",
        answer: "Unbedingt.",
      },
    ],
  },
  contact: {
    kicker: "Kontakt",
    title: "Fragen? Schreib uns.",
    text: "Ob Frage zum Ablauf oder Lust, Side Project Saturday in deiner Stadt zu starten – wir freuen uns auf deine Nachricht.",
    questionSubject: "Frage zu Side Project Saturday",
    citySubject: "Side Project Saturday in meiner Stadt",
    cityLink: "Side Project Saturday in deiner Stadt starten",
  },
  footer: {
    nav: "Links",
    madeIn: "Gebaut an einem Samstag in München.",
  },
  teaser: {
    title: "Etwas Neues kommt nach München.",
    subline: "Für alle, die eine Idee zum Leben erwecken wollen.",
    follow: "Auf Instagram folgen",
    revealLabel: "Wir verraten alles am",
  },
  legal: {
    nav: "Rechtliches",
    imprint: "Impressum",
    privacy: "Datenschutz",
  },
};
