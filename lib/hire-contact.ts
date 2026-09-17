export const HIRE_EMAIL = "hello@allears.nz";
export const HIRE_PHONE_DISPLAY = "021 178 0355";
export const HIRE_PHONE_TEL = "+64211780355";

/**
 * What a customer is told when the booth's decks are out on an All Ears job.
 *
 * A gear-blocked day used to read as "fully booked", which is both wrong and
 * dead-ended: nothing is booked, the gear is simply somewhere else, and the one
 * person who knows whether it's coming back early is on the end of the hire
 * phone. So the block now names itself and hands over a number.
 *
 * Every surface that can hit the block says the same thing — the booking flow's
 * option step, the time picker, and the 409 from `POST /api/bookings` when the
 * DB trigger refuses an insert. Keep them matched; the number here is the hire
 * line on the All Ears site, not the studio inbox, because it's a hire question.
 */
export const GEAR_BLOCK_HEADING = "The decks are out on a hire that day.";

/** Plain-text form, for the booking API's 409 body. */
export const GEAR_BLOCK_NOTE =
  `The booth's CDJs and mixer double as All Ears hire stock, so availability is ` +
  `intermittent while they're out on a job. Pick another day, or call ${HIRE_PHONE_DISPLAY} ` +
  `and we'll tell you whether that one can work.`;

export function buildHireMailto(opts?: {
  product?: string;
  subject?: string;
}): string {
  const subject =
    opts?.subject ??
    (opts?.product ? `Hire enquiry: ${opts.product}` : "Hire enquiry");
  const bodyLines = [
    "Hi All Ears,",
    "",
    opts?.product
      ? `I'd like to enquire about hiring the ${opts.product}.`
      : "I'd like to enquire about hire.",
    "",
    "Dates needed:",
    "Delivery or pickup:",
    "Anything else:",
    "",
    "Thanks",
  ];
  const body = bodyLines.join("\n");
  return `mailto:${HIRE_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}
