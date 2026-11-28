import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { HIRE_PHONE_DISPLAY, HIRE_PHONE_TEL } from "@/lib/hire-contact";
import {
  STUDIO_CLOSED_LINE,
  STUDIO_CLOSED_TITLE,
  WEEKNIGHT_CDJ_DEAL,
  weeknightDealPriceLabel,
} from "@/lib/studio-status";

/** What /studio/book shows while the studio is closed (lib/studio-status.ts). */
export function StudioClosed() {
  const price = weeknightDealPriceLabel();
  return (
    <Section className="pt-32 md:pt-40">
      <div className="max-w-3xl">
        <p className="eyebrow">Studio · Bookings paused</p>
        <h1 className="display mt-4 text-text">{STUDIO_CLOSED_TITLE}.</h1>
        <p className="lead mt-5 text-pretty">{STUDIO_CLOSED_LINE}</p>
        <div className="mt-10 border-t border-border pt-8">
          <h2 className="text-xl font-semibold text-text">Want to practise on CDJs in the meantime?</h2>
          <p className="mt-3 text-text-muted text-pretty">
            Take them home instead. On {WEEKNIGHT_CDJ_DEAL.days} you get{" "}
            {WEEKNIGHT_CDJ_DEAL.nights} nights for the price of one, at {WEEKNIGHT_CDJ_DEAL.discountPct}% off
            the hire rate{price ? `: a CDJ-3000 for both nights is ${price}` : ""}.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/hire#${WEEKNIGHT_CDJ_DEAL.anchor}`} className="btn btn-primary">
              See the hire rates <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={`tel:${HIRE_PHONE_TEL}`}
              className="btn btn-secondary"
              aria-label={`Call ${HIRE_PHONE_DISPLAY}`}
            >
              <Phone className="size-4" aria-hidden /> Call {HIRE_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
