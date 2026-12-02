import { ButtonLink } from "./ButtonLink";
import { Container } from "./Container";
import { Kicker } from "./Section";

type NextMeetupProps = {
  // „Erstes Treffen“ bzw. „Nächstes Treffen“
  label: string;
  // z. B. { label: "16.01.", dateTime: "2027-01-16" }
  date: { label: string; dateTime: string };
  // z. B. „Samstag, ab 11 Uhr“ und „München · Ort folgt in Kürze“
  when: string;
  where: string;
  afterwards: string;
  cta: string;
  whatsappUrl: string;
};

// Der Schluss der Seite: das nächste Treffen groß, darunter der Weg in die
// WhatsApp-Community. Orange ist hier das Datum. Der Button ist deshalb creme,
// wie im Teaser, damit es höchstens zwei orange Momente pro Bildschirm gibt.
export function NextMeetup({
  label,
  date,
  when,
  where,
  afterwards,
  cta,
  whatsappUrl,
}: NextMeetupProps) {
  return (
    <section
      id="treffen"
      aria-labelledby="treffen-titel"
      className="surface-navy"
    >
      <Container className="grid reveal gap-10 py-24 md:grid-cols-12 md:items-end md:gap-x-10 md:py-36">
        <div className="md:col-span-7">
          <Kicker as="h2" id="treffen-titel">
            {label}
          </Kicker>
          <p className="mt-5 font-display text-big-date font-extrabold text-orange">
            <time dateTime={date.dateTime}>{date.label}</time>
          </p>
          <p className="mt-6 text-lead font-semibold">{when}</p>
          <p className="mt-1 text-cream/70">{where}</p>
          <p className="mt-1 text-cream/70">{afterwards}</p>
        </div>
        <div className="md:col-span-5">
          <ButtonLink href={whatsappUrl} tone="cream" className="w-full">
            {cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
