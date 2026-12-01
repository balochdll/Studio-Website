import { budgetBands } from "@/content/site";

/** The project brief: what the form collects, how it is checked and how it reads as an email. */

export const BUYERS = [
  { id: "explainer", label: "A product or process explained", who: "Startups and product teams" },
  { id: "agency", label: "Animation produced for our client", who: "Advertisers and agencies" },
  { id: "industrial", label: "Equipment modelled and animated in 3D", who: "Manufacturers and heavy industry" },
  { id: "legal", label: "A scenario animated for a case", who: "Law firms" },
  { id: "other", label: "Something else", who: "Tell us in the next step" },
] as const;

export type BuyerId = (typeof BUYERS)[number]["id"];

export const TIMELINES = ["As soon as possible", "Within a month", "One to three months", "More than three months", "No fixed date"] as const;
export const CAD_ANSWERS = ["Yes", "Some of it", "No"] as const;
export const LEGAL_PURPOSES = ["Trial", "Mediation", "Demand package", "Deposition", "Not sure yet"] as const;

export type Brief = {
  buyer: BuyerId;
  need: string;
  cad?: (typeof CAD_ANSWERS)[number];
  firm?: string;
  purpose?: (typeof LEGAL_PURPOSES)[number];
  neededBy?: string;
  timeline: (typeof TIMELINES)[number];
  budget: (typeof budgetBands)[number];
  name: string;
  email: string;
  company: string;
  phone: string;
  nda: boolean;
};

export type BriefErrors = Partial<Record<keyof Brief, string>>;
export type BriefResult = { ok: true; brief: Brief; spam: boolean } | { ok: false; errors: BriefErrors };

/** Which fields each step of the form owns. */
export const STEP_FIELDS: (keyof Brief)[][] = [
  ["buyer"],
  ["need", "cad", "firm", "purpose", "neededBy"],
  ["timeline", "budget"],
  ["name", "email", "company", "phone"],
];

const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/;
const PHONE = /^[0-9+().\-\s]{7,40}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function text(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

function oneLine(v: string): boolean {
  // Control characters, line breaks included, have no place in a one-line field.
  // Includes the Unicode line and paragraph separators, which mail clients show as new lines.
  return !/[\u0000-\u001f\u007f\u0085\u2028\u2029]/.test(v);
}

function pick<T extends readonly string[]>(options: T, v: unknown): T[number] | undefined {
  return options.find((o) => o === v);
}

function check(input: Record<string, unknown>): { brief: Brief; errors: BriefErrors } {
  const errors: BriefErrors = {};
  const buyer = BUYERS.find((b) => b.id === input.buyer)?.id;
  if (!buyer) errors.buyer = "Choose the option closest to what you need.";

  const need = text(input.need);
  if (need.length < 20) errors.need = "Tell us a little more: a sentence or two is enough.";
  else if (need.length > 4000) errors.need = "Please keep this under 4,000 characters.";

  const timeline = pick(TIMELINES, input.timeline);
  if (!timeline) errors.timeline = "Choose when you need it.";
  const budget = pick(budgetBands, input.budget);
  if (!budget) errors.budget = "Choose a budget range. “Not sure yet” is fine.";

  const name = text(input.name);
  if (name.length < 2 || name.length > 120 || !oneLine(name)) errors.name = "Enter your name.";
  const email = text(input.email);
  if (email.length > 254 || !oneLine(email) || !EMAIL.test(email)) errors.email = "Enter an email address we can reply to.";
  const company = text(input.company);
  if (company.length > 160 || !oneLine(company)) errors.company = "Please shorten the company name.";
  const phone = text(input.phone);
  if (phone && !PHONE.test(phone)) errors.phone = "Enter a phone number, or leave this empty.";

  const brief: Brief = {
    buyer: buyer ?? "other",
    need,
    timeline: timeline ?? TIMELINES[0],
    budget: budget ?? budgetBands[0],
    name,
    email,
    company,
    phone,
    nda: input.nda === true,
  };

  if (buyer === "industrial") {
    const cad = pick(CAD_ANSWERS, input.cad);
    if (!cad) errors.cad = "Tell us whether you have CAD for it.";
    else brief.cad = cad;
  }
  if (buyer === "legal") {
    const firm = text(input.firm);
    if (firm.length < 2 || firm.length > 160 || !oneLine(firm)) errors.firm = "Enter the name of your firm.";
    else brief.firm = firm;
    const purpose = pick(LEGAL_PURPOSES, input.purpose);
    if (!purpose) errors.purpose = "Choose what the animation is for.";
    else brief.purpose = purpose;
    const neededBy = text(input.neededBy);
    if (neededBy) {
      if (!DATE.test(neededBy) || Number.isNaN(Date.parse(neededBy))) errors.neededBy = "Enter a date, or leave this empty.";
      else brief.neededBy = neededBy;
    }
  }
  return { brief, errors };
}

/** Checks a whole brief, as the server does before sending it. */
export function validateBrief(input: unknown): BriefResult {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, errors: { need: "The brief could not be read. Please try again." } };
  }
  const record = input as Record<string, unknown>;
  const { brief, errors } = check(record);
  if (Object.keys(errors).length) return { ok: false, errors };
  // "website" is a field people never see. Only automated form-fillers complete it.
  return { ok: true, brief, spam: text(record.website) !== "" };
}

/** Checks only the fields on one step, so the form can stop the visitor at the right place. */
export function validateStep(step: number, input: Record<string, unknown>): BriefErrors {
  const { errors } = check(input);
  const fields = STEP_FIELDS[step] ?? [];
  const out: BriefErrors = {};
  for (const f of fields) if (errors[f]) out[f] = errors[f];
  return out;
}

/** Subject, recipients and body of the email that carries a brief to the studio. */
export function buildEmail(b: Brief, opts: { from: string; to: string[]; suspectedSpam: boolean }) {
  const buyer = BUYERS.find((x) => x.id === b.buyer);
  return {
    from: opts.from,
    to: opts.to,
    reply_to: b.email,
    // A brief that tripped the hidden-field trap is still delivered, marked, in case a real
    // person's browser filled the field in for them.
    subject: `${opts.suspectedSpam ? "[Suspected spam] " : ""}New project brief: ${buyer?.who ?? "Website"} (${b.budget})`,
    text: briefToText(b),
  };
}

/** The brief as plain text, for the email to the studio and for the fallback email link. */
export function briefToText(b: Brief): string {
  const buyer = BUYERS.find((x) => x.id === b.buyer);
  const lines: string[] = [`From: ${b.name} <${b.email}>`];
  if (b.company) lines.push(`Company: ${b.company}`);
  if (b.phone) lines.push(`Phone: ${b.phone}`);
  lines.push("", `Needs: ${buyer?.label ?? b.buyer}`);
  if (b.firm) lines.push(`Firm: ${b.firm}`);
  if (b.purpose) lines.push(`For: ${b.purpose}`);
  if (b.neededBy) lines.push(`Date needed: ${b.neededBy}`);
  if (b.cad) lines.push(`CAD available: ${b.cad}`);
  lines.push(`Timeline: ${b.timeline}`, `Budget: ${b.budget}`, `NDA requested: ${b.nda ? "yes" : "no"}`, "", b.need);
  return lines.join("\n");
}
