import "server-only";
import { assertValidCampaign } from "@/lib/campaign-check";
import type { CampaignConfig } from "@/lib/state";

// Alle Zeitpunkte der Kampagne an einer Stelle.
// Eine Terminänderung ist immer genau eine Zeile in dieser Datei.
//
// So werden Zeiten geschrieben: "2026-11-08T18:00:00+01:00"
//   +01:00 = Winterzeit (Ende Oktober bis Ende März), +02:00 = Sommerzeit
// Tippfehler fallen beim Build auf: Dann bleibt die bisherige Version online,
// und GitHub zeigt eine Fehlermeldung mit dem richtigen Wert.
//
// Tipp: Umschaltzeitpunkte 10 Minuten vor den Instagram-Post legen. Die Seite
// wird höchstens alle 5 Minuten neu erzeugt und ist dann sicher umgestellt.

// Seit dem 02.12.2026 ist die volle Seite sichtbar, ohne Teaser bis zum 01.01.
// Am 01.01. kommt das Video, das die Idee erklärt; die Seite schaltet dafür nicht um.
const launchTime = "2026-12-02T10:00:00+01:00";

export const campaign = {
  timeZone: "Europe/Berlin",

  // Ab wann der Teaser die Platzhalterseite ersetzt (null = Platzhalter bleibt).
  // Geht nur, wenn Impressum und Datenschutz vollständig sind (content/legal.ts).
  teaserAt: "2026-10-11T08:00:00+02:00",

  // Ab hier volle Seite statt Teaser
  launchAt: launchTime,

  // Ab hier ist der Ort sichtbar. launchTime = sobald er in content/venue.ts
  // eingetragen ist; bis dahin steht dort „Ort folgt in Kürze“.
  venueRevealAt: launchTime,

  // Erstes Treffen (fest)
  firstMeetup: "2027-01-16",

  // Samstags (6) ab 11 Uhr. Wochentage: 0 = Sonntag … 6 = Samstag
  // Wie oft es nach dem ersten Treffen weitergeht, ist noch offen (geplant: 2. und
  // 4. Samstag im Monat). Bis das eingebaut ist, rechnet die Seite mit jedem Samstag.
  // Auf der Seite steht nur der Beginn („ab 11 Uhr“), weil die Dauer offen ist.
  // Das Ende braucht die Seite trotzdem: für Kalendereinträge und um nach dem
  // Treffen auf den nächsten Samstag umzuschalten.
  weekly: { weekday: 6, start: "11:00", end: "12:30" },

  // Samstage, an denen kein Treffen stattfindet, z. B. ["2027-03-27"].
  // Weihnachten und Neujahr liegen vor dem ersten Treffen (Issue #3).
  skipDates: [],
} as const satisfies CampaignConfig;

assertValidCampaign(campaign);
