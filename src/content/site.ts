export const site = {
  name: "Keach Studio",
  url: "https://keachstudio.com",
  /**
   * The launch switch. While false, every page and every response tells search
   * engines not to index it, and robots.txt lists no sitemap. Set to true on the
   * day the new site replaces the old one, and not before.
   */
  launched: false,
  /** Interim number: the studio plans a dedicated line. */
  phone: "+1 (866) 478-6664",
  phoneHref: "tel:+18664786664",
  email: "info@keachstudio.com",
  /** Where project briefs are delivered. Overridden by the BRIEF_RECIPIENTS environment variable. */
  briefRecipients: ["info@keachstudio.com", "khalid@keachstudio.com"],
  /** Calendar booking link, supplied by the studio on 4 December 2026. If emptied, "Book a call" dials the phone. */
  bookingUrl: "https://calendly.com/khalid-keachagency/30min",
  address: ["5906 Jessamine St", "Houston, Texas 77081"],
  city: "Houston",
  region: "TX",
  postalCode: "77081",
  country: "US",
  startingPrice: "$5,000",
  /** Typical project length, as stated by the studio. */
  typicalTimeline: "one to three months",
};

/** Named by the client on 1 December 2026. Photographs to follow. */
export const team = [
  { name: "Khalid Baloch", role: "Chief Executive Officer" },
  { name: "Murtaza Zaidi", role: "Creative Director and Chief Operating Officer" },
  { name: "Kawish Ali", role: "Key Account Manager" },
];

/** Budget bands for the brief form. The floor and the bands were confirmed by the client. */
export const budgetBands = ["$5,000 to $10,000", "$10,000 to $25,000", "$25,000 to $50,000", "$50,000 or more", "Not sure yet"] as const;

export function bookCallHref(): string {
  return site.bookingUrl || site.phoneHref;
}
