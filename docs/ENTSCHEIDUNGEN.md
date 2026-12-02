# Entscheidungen

Was wir festgelegt haben und wo wir bewusst vom [Brief](BRIEF.md) abweichen, jeweils mit Begründung.
Neueste Einträge oben.

## 2026-12-02 · Design-Überarbeitung und alle Abschnitte der Startseite

Gedacht von der Frage aus: Was muss jemand, der vom Instagram-Video kommt, in welcher Reihenfolge verstehen, und
wie zeigt man das, statt es zu erzählen? (Steve Krug: „Don't make me think“.)

- **Hero als Einladung:** Event-Karte, wie man sie von Meetup oder Luma kennt (Konvention statt Erfindung):
  Kalenderblatt „JAN 16“, „Erstes Treffen · Samstag, ab 11 Uhr · München, Ort folgt in Kürze · Kostenlos, ohne
  Anmeldung“, darunter der WhatsApp-Button. Die Antworten auf die häufigsten Zweifel stehen direkt über dem Button.
  Der Button liegt in voller Breite unter der Karte, sonst bräche er auf 360px um.
- **„Für alle, die eine Idee zum Leben erwecken wollen.“ als Bild:** ein Laptopdeckel, beklebt mit den
  Projekt-Beispielen und dem B-Sticker der Community (die Idee „wie Sticker auf einem Laptop“ stammt aus dem Brief).
  Zeigt in einer Sekunde: Projekte aller Art. Die Überschrift ist Johannes' Teaser-Satz, „Gemeinsam sind wir
  stärker.“ leitet seinen Text darunter ein.
- **Ablauf als Zeitlinie:** drei orange Stationen, verbunden durch eine Linie. Was nacheinander passiert, sieht man
  so sofort als Abfolge.
- **Alles zielt auf das erste Treffen.** Kein „einmal pro Woche“, kein „jeden Samstag“: Wie oft es danach
  weitergeht, ist offen (geplant: 2. und 4. Samstag im Monat, #16). Die Beschreibung für Suchmaschinen nennt
  „Erstes Treffen: Sa, 16. Januar, ab 11 Uhr“. Das Treffen steht nur einmal auf der Seite, ohne eigenen Abschnitt
  am Ende.
- **Reihenfolge:** Hero → Worum es geht → So läuft ein Samstag → Warum jetzt? → Fragen & Antworten → Zitat →
  Kontakt → Fußzeile. Das Zitat ist der Schlussgedanke nach den Fragen.
- **Navy als durchgehende Grundfarbe,** wie im Hero, im Teaser und auf Instagram: Wer vom Post kommt, erkennt die
  Marke sofort. Die Abschnitte trennen feine Linien (Steve Krug: klar abgegrenzte Bereiche mit klarer Überschrift).
  Kein farbiges Band über die volle Breite. Verworfen: Creme als Hauptfläche mit dunkelgrauer Schrift (wirkte flach
  und drehte den Markenlook um), mehrere bunte Wechsel (Hellblau neben warmem Creme biss sich) und das Zitat als
  hellblaues Band über die ganze Breite (fiel aus der Reihe).
- **Farbige Flächen nur als Gegenstände auf der Seite,** innerhalb der normalen Ränder: die Einladungskarte im
  Hero, der Laptop und die hellblaue Zitat-Karte. So bleibt Navy die Fläche und alles andere liegt darauf.
- **Aufbau wie in einem Magazin:** Ab Tablet steht die Überschrift links und der Inhalt rechts (`Section`, auch
  beim Kontakt). Über jeder Überschrift eine kleine Zeile in Versalien mit kurzem orangem Strich. Abstände ca.
  110px zwischen Abschnitten auf dem Handy, 160px auf dem Desktop.
- **Sticker:** verschiedene Farben (Creme, Hellblau, einmal Orange mit großer fetter Schrift), Formen und
  Drehungen. „Dein Projekt“ ist gestrichelt: der freie Platz auf dem Laptop. Keine sichtbare Bildunterschrift, der
  Laptop spricht für sich; für Screenreader heißt die Liste „Beispiele für Projekte“.
- **„Warum jetzt?“** (Text von Johannes) steht als Abschnitt auf der Startseite statt auf einer eigenen Seite. Die
  Einleitung soll Mut machen und für Gestaltung werben, ohne negative Behauptung über den Standort und ohne
  Fingerzeig auf andere: „In jedem Rückgang steckt auch Raum zum Gestalten. Es braucht nur den Mut, anzufangen.“
  Verworfen: „Wo andere Stillstand sehen …“ („Stillstand“ zu hart, „wo andere“ zeigt mit dem Finger). Die Absätze
  danach sind Johannes' Text.
- **Zitat als hellblaue Karte** mit abgerundeten Ecken, bündig mit den Überschriften. Oben rechts klebt schräg der
  B-Sticker, wie auf dem Laptop. Anführungszeichen in Navy (Orange wäre auf Hellblau zu schwach), das öffnende
  hängt in den Rand. Auf dem Desktop ist die Schrift größer, damit das Zitat die breite Karte füllt.
- **Keine Gedankenstriche** (– und —) in den Texten der Website: Sie wirken wie KI-Text. Stattdessen Punkt,
  Doppelpunkt, Komma oder „und“. Gilt auch für neue Texte und Übersetzungen (siehe CLAUDE.md).
- **Nicht gendern:** „Schauspieler, Astronaut, Gründer“ statt -in-Formen, „alle erzählen, woran sie arbeiten“
  statt „jede Person“. Natürliche Sprache statt Konstruktionen.
- **Kontakt:** Die E-Mail-Adresse selbst ist der große Link (Betreff vorausgefüllt), darunter „Side Project
  Saturday in deiner Stadt starten“. Statt zwei Buttons, weil man die Adresse so auch sieht und abschreiben kann.
- **Fragen & Antworten kurz gehalten (7 statt 10):** nur, was die Seite nicht schon beantwortet, die wichtigsten
  zuerst. Raus: „Wo genau findet es statt?“ (steht auf der Einladungskarte) und „Kann ich Freunde mitbringen?“
  (versteht sich von selbst). Kosten und Anmeldung sind eine Frage. Neu gegenüber dem Brief: „Ich kenne dort
  niemanden. Ist das komisch?“; „Wie lange geht ein Treffen?“ ersetzt „Muss ich die ganze Zeit bleiben?“.
- **Einblenden** nur mit CSS-Scroll-Animationen, ohne JavaScript. Browser ohne Unterstützung und „Bewegung
  reduzieren“ zeigen alles sofort.
- **Pfeil-Links:** Der Pfeil hängt mit geschütztem Leerzeichen am letzten Wort, damit er bei Umbrüchen nicht allein
  am rechten Rand steht.

## 2026-12-02 · „Ort folgt in Kürze“ statt „München Innenstadt“, Sprachumschalter vorerst aus

- Im Hero steht bei „Wo“ jetzt „München“ und darunter etwas zurückgenommen „Ort folgt in Kürze“. Mit „Innenstadt“
  hätten Leute nach einem bestimmten Café gesucht, obwohl der Ort noch nicht feststeht. Auch die Beschreibung
  für Suchmaschinen sagt nur noch „in München“.
- **DE / EN ist ausgeblendet,** bis es die englische Seite gibt; „EN“ führte seit dem Launch auf eine 404-Seite.
  Die englische Version kommt nach der Überarbeitung von Design und Inhalten, damit nicht jeder Text zweimal
  angepasst werden muss.

## 2026-12-02 · Sofort live, samstags ab 11 Uhr, Domain builder.community

- **Kein geschlossener Release am 01.01. mehr.** Es gibt keine Ankündigung vorher, am 01.01. kommt direkt das
  Video, das die Idee erklärt. Deshalb ist die volle Seite seit dem 02.12.2026 live (`launchAt`), der Teaser ist
  vorbei. Zunächst mit Kopfzeile und Hero, die alle Kerninfos enthalten; die restlichen Abschnitte folgen bis zum
  01.01.
- **Ort „folgt in Kürze“.** `venueRevealAt` = `launchAt`: Der Ort erscheint, sobald er eingetragen ist.
- **Samstags ab 11 Uhr** (vorher 10–13 Uhr). Auf der Seite steht nur der Beginn, weil die Dauer offen ist; die
  FAQ fragt deshalb „Muss ich die ganze Zeit bleiben?“. Intern endet ein Treffen um 12:30 Uhr: für
  Kalendereinträge und um danach auf den nächsten Samstag umzuschalten. `formatTimeRange` ist durch
  `formatStartTime` ersetzt.
- **Domain builder.community** statt munich.builder.community. www und munich leiten dorthin weiter.

## 2026-11-25 · Textschrift DM Sans statt Instrument Sans

- Die Textschrift ist jetzt **DM Sans**. Instrument Sans gibt es in Canva nicht, DM Sans schon. So nutzen Website
  und Social-Media-Grafiken dieselben zwei Schriften: Bricolage Grotesque für Überschriften, DM Sans für Text.
  Beide sind frei (SIL Open Font License) und werden auf der Website weiter selbst gehostet.
- DM Sans läuft etwas breiter: „WhatsApp-Community beitreten“ braucht bei 19 px fett 305 px. Der Button hat deshalb
  4 statt 8 px seitlichen Innenabstand (312 px Platz bei 360 px Bildschirmbreite). Das sieht man nicht, weil der
  Button immer die volle Breite hat und der Text mittig steht.

## 2026-11-24 · Samstags 10–13 Uhr, Launch um 12 Uhr mit Ort

- Treffen jeden Samstag **10–13 Uhr** (vorher 9–12). Weiter drei Stunden, die FAQ „Muss ich die ganzen drei
  Stunden bleiben?“ passt.
- **Kein eigener Ort-Drop.** Am 01.01. um 12 Uhr kommt ein Ankündigungsvideo mit Ort und erstem Treffen. Wer dann
  auf die Seite kommt, soll sofort wissen, wann und wo. Die Seite schaltet um 11:50 Uhr direkt vom Teaser auf die
  volle Seite mit Ort (`venueRevealAt` = `launchAt`), der Zustand `launch` („Ort wird am … verraten“) entfällt.
  Die Prüfung in `lib/campaign-check.ts` erlaubt dafür jetzt den gleichen Zeitpunkt.
- Instagram vorher: Anfang Dezember ein Sneak-Peek-Post.

## 2026-11-24 · München, Launch am 01.01.2027, erstes Treffen am 16.01.2027

- Die Community startet in **München**, Domain **munich.builder.community**. Brief, Texte und die älteren
  Einträge in diesem Log sind auf München umgestellt; die Entscheidungen selbst gelten unverändert.
- Name auf der Seite: **Munich Builder Community**, englisch wie die Domain, der Instagram-Account
  @munich.builders, „builder.community“ und „Side Project Saturday“. Im deutschen Fließtext steht „München“
  („Etwas Neues kommt nach München.“, „München Innenstadt“).
- Termine: Launch der Website am **Fr, 01.01.2027**, erstes Treffen am **Sa, 16.01.2027** (beides fest).
- Keine Ausfälle eingetragen: Weihnachten und Neujahr liegen vor dem ersten Treffen.

## 2026-10-10 · Teaser-Text

- Überschrift „Etwas Neues kommt nach München.“ statt „Etwas startet in München.“ (Brief):
  klingt natürlicher und hält die Neugier offen. Verworfen: „Eine neue Community startet in München.“,
  weil es verrät, was es ist, und austauschbar klingt (es gibt viele Communities). Ein Teaser soll eine
  Frage öffnen, die erst der Launch beantwortet.
- „Wir verraten alles am“ steht klein über dem großen Datum. Ohne diese Zeile war unklar, dass am Launch-Tag
  nur die Enthüllung kommt und nicht schon das erste Treffen.
- Die Teaser-Überschrift ist eine Stufe kleiner als die H1 der Hauptseite (text-teaser-title). So steht
  sie ab 360 px in zwei Zeilen, und der Teaser passt ohne Scrollen auf einen Bildschirm. Blickfang ist das
  große orange Datum.

## 2026-10-10 · Zustand „placeholder“ vor dem Teaser

Neu gegenüber dem Brief: Bis in `content/campaign.ts` ein `teaserAt` steht, zeigt die Startseite eine ruhige
Platzhalterseite. Der Teaser lässt sich nur freischalten, wenn Impressum und Datenschutz vollständig sind;
sonst bricht der Build ab.

## 2026-10-10 · GitHub-Organisation und E-Mail

- Code liegt in der Organisation **Builder-Community** als Repo `website` (vorher im persönlichen Account
  johannesbrix). Die Organisation gehört dem Account johannesbrix (Owner).
- Kontaktadresse ist **hello@builder.community**, passend zur englischen Marke und zum Wachstum in weitere
  Städte. hallo@builder.community landet im selben Postfach.

## 2026-10-09 · Hero: Variante A, Inhalt oben, so hoch wie der Inhalt

Johannes' Vorgabe: so entscheiden, wie Steve Krug („Don't make me think“) es tun würde.

- **Variante A (rein typografisch).** Variante B mit großem B unten rechts sah auf einem echten iPhone in
  Safari auf den ersten Blick genauso aus wie A: Das B braucht über 700 px sichtbare Höhe und erschien erst
  beim Scrollen. Es hätte keine Information hinzugefügt.
- **Inhalt steht oben**, dort, wo der Blick beginnt, statt unten mit leerem Bereich darüber.
- **Kein bildschirmfüllender Hero** (Abweichung vom Brief: `min-height: 100svh`). Der Hero ist so hoch wie
  sein Inhalt. Auf großen Handys schaut die nächste Sektion herein, damit niemand die Seite für zu Ende hält
  („falscher Boden“). Auf kleinen Handys ändert sich nichts, dort ist der Inhalt ohnehin höher als der
  Bildschirm.
- **„Side Project Saturday“ in vollem Creme** statt gedimmt: Wer vom Instagram-Reel kommt, sucht genau diesen
  Namen.
- Ob das große B ab Tablet/Desktop auftaucht, wird beim Desktop-Layout (Etappe 3) mit demselben Maßstab
  entschieden.

## 2026-10-09 · Schrift der Überschriften: Bricolage Grotesque

Im direkten Vergleich mit Schibsted Grotesk dynamischer und charakterstärker; passt zum handgezeichneten B.

## 2026-10-09 · Wann und Wo als kleine Tabelle

Statt „Jeden Samstag · 9–12 Uhr · München Innenstadt“ als Zeile: zwei Spalten mit Beschriftung (WANN, WO)
und darunter das erste bzw. nächste Treffen. Schneller zu erfassen, Inhalt unverändert.

## 2026-10-09 · Button passt ab 360 px in eine Zeile

„WhatsApp-Community beitreten“ bleibt 19 px fett (nötig für den Kontrast Navy auf Orange), bekommt aber eine
minimal engere Laufweite und weniger Innenabstand. Gemessen: 296,5 px Text in 304 px Platz bei 360 px Breite.

## 2026-10-09 · Fokus-Ring und Links auf hellen Flächen in Navy

Der Brief sieht Sky für Fokus-Ringe und Links vor. Sky auf Creme hat aber nur 1,1:1 Kontrast und wäre
unsichtbar. Deshalb setzen die Flächen (`surface-navy`, `surface-cream`, `surface-sky`) die Farben passend:
auf Navy Sky, auf Creme und Sky Navy.

## 2026-10-09 · Caching mit „use cache“ statt `export const revalidate`

Next.js 16.4 aktiviert standardmäßig das neue Modell „Cache Components“; das alte fällt mit der nächsten
Hauptversion weg. Das Ziel aus dem Brief bleibt gleich (statische Seite, höchstens alle 5 Minuten neu erzeugt),
geschrieben wird es als `"use cache"` mit `cacheLife`.

## 2026-10-09 · Zwei Root-Layouts für Deutsch und Englisch

`app/(de)/` und später `app/(en)/`, jeweils mit eigenem `<html lang>`. Routengruppen stehen nicht in der URL,
Datei und Adresse entsprechen sich also eins zu eins. Der offizielle Weg mit `app/[lang]/` hätte
Umschreib-Regeln gebraucht, damit Deutsch ohne `/de` unter `/` erreichbar bleibt.

## 2026-10-09 · Reihenfolge: Teaser vorgezogen, Domain zum Start

Der Teaser muss bis ca. 20.10. live sein; im Brief kam die Domain erst in Etappe 9. Fahrplan: Issue #6.

## 2026-10-09 · Projektordner außerhalb von OneDrive

Code liegt in `C:\Users\Johannes\Projekte\builder-community`, weil OneDrive sonst `node_modules` und den
Build-Ordner synchronisieren und Dateien sperren würde. Backup ist GitHub.
