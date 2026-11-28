import { productBySlug } from "@/lib/products";

/**
 * THE STUDIO IS CLOSED FOR RENOVATIONS (Will, 28 Nov 2026).
 *
 * One switch, read by the booking page (which shows the notice instead of the
 * flow) and by `POST /api/bookings` (which refuses with the same words). The
 * database holds the same line as an open-ended blackout (`blackout_periods`,
 * "Temporarily closed for renovations"), so the crew app's quick-book and any
 * other path that writes a booking is refused there too. To reopen: set this to
 * false, deploy, and delete that blackout row.
 */
export const STUDIO_CLOSED = true;

export const STUDIO_CLOSED_TITLE = "Temporarily closed for renovations";

export const STUDIO_CLOSED_LINE =
  "The Unit 20 studio is closed while we renovate, so studio bookings are paused for now.";

/**
 * While the room is shut, the decks go home with you. Weeknights only: two
 * nights for the price of one, and that one night is 60% off the day rate.
 * Shown on /hire#weeknight-cdj and linked from the closed notice.
 */
export const WEEKNIGHT_CDJ_DEAL = {
  anchor: "weeknight-cdj",
  discountPct: 60,
  nights: 2,
  days: "Monday to Thursday nights",
};

/** "$52+GST": one unit for both nights under the deal. */
export function weeknightDealPriceLabel(slug = "pioneer-dj-cdj-3000"): string | null {
  const p = productBySlug(slug);
  if (!p) return null;
  const cents = Math.round(p.priceDailyCents * (1 - WEEKNIGHT_CDJ_DEAL.discountPct / 100));
  const dollars = cents % 100 === 0 ? (cents / 100).toFixed(0) : (cents / 100).toFixed(2);
  return `$${dollars}+GST`;
}
