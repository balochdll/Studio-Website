import { describe, expect, it } from "vitest";
import { briefToText, buildEmail, validateBrief, validateStep, TIMELINES } from "@/lib/brief";
import { budgetBands } from "@/content/site";

const good = {
  buyer: "explainer",
  need: "A ninety second explainer for our scheduling product, for the homepage.",
  timeline: TIMELINES[1],
  budget: budgetBands[0],
  name: "Dana Reyes",
  email: "dana@example.com",
  company: "Example Co",
  phone: "",
  nda: false,
  website: "",
};

describe("validateBrief", () => {
  it("accepts a complete brief and trims it", () => {
    const r = validateBrief({ ...good, name: "  Dana Reyes  " });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.brief.name).toBe("Dana Reyes");
  });

  it("rejects anything that is not an object", () => {
    for (const v of [null, undefined, "x", 4, []]) expect(validateBrief(v).ok).toBe(false);
  });

  it("names each missing or bad field", () => {
    const r = validateBrief({ ...good, buyer: "stop-motion", need: "too short", email: "not-an-email", name: "", budget: "$1" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["budget", "buyer", "email", "name", "need"]);
  });

  it("requires the law firm and purpose for legal briefs", () => {
    const r = validateBrief({ ...good, buyer: "legal" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["firm", "purpose"]);
    expect(validateBrief({ ...good, buyer: "legal", firm: "Reyes Law", purpose: "Mediation", neededBy: "2027-03-01" }).ok).toBe(true);
  });

  it("requires the CAD answer for industrial briefs", () => {
    const r = validateBrief({ ...good, buyer: "industrial" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors)).toEqual(["cad"]);
    expect(validateBrief({ ...good, buyer: "industrial", cad: "Some of it" }).ok).toBe(true);
  });

  it("refuses line breaks in one-line fields, so nothing can forge email headers", () => {
    const r = validateBrief({ ...good, name: "Dana\r\nBcc: someone@example.com" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.name).toBeDefined();
  });

  it("limits length", () => {
    expect(validateBrief({ ...good, need: "x".repeat(4001) }).ok).toBe(false);
    expect(validateBrief({ ...good, email: "a".repeat(250) + "@example.com" }).ok).toBe(false);
  });

  it("flags a filled honeypot without calling it an error the sender can see", () => {
    const r = validateBrief({ ...good, website: "http://spam.example" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.spam).toBe(true);
  });

  it("ignores fields that do not belong to the chosen buyer", () => {
    const r = validateBrief({ ...good, firm: "Reyes Law", cad: "Yes" });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.brief.firm).toBeUndefined();
      expect(r.brief.cad).toBeUndefined();
    }
  });

  it("rejects a date that is not a date", () => {
    const r = validateBrief({ ...good, buyer: "legal", firm: "Reyes Law", purpose: "Trial", neededBy: "next week" });
    expect(r.ok).toBe(false);
  });
});

describe("validateStep", () => {
  it("only reports the fields on the step being checked", () => {
    expect(Object.keys(validateStep(0, { buyer: "" }))).toEqual(["buyer"]);
    expect(validateStep(0, { buyer: "agency" })).toEqual({});
    expect(Object.keys(validateStep(1, { buyer: "legal", need: good.need })).sort()).toEqual(["firm", "purpose"]);
    expect(Object.keys(validateStep(2, {})).sort()).toEqual(["budget", "timeline"]);
    expect(Object.keys(validateStep(3, { name: "Dana Reyes" }))).toEqual(["email"]);
  });
});

describe("briefToText", () => {
  it("lists what was asked for in plain text", () => {
    const r = validateBrief({ ...good, buyer: "legal", firm: "Reyes Law", purpose: "Trial", nda: true });
    if (!r.ok) throw new Error("fixture invalid");
    const text = briefToText(r.brief);
    for (const part of ["Dana Reyes", "dana@example.com", "Reyes Law", "Trial", budgetBands[0], "NDA requested: yes", good.need]) {
      expect(text).toContain(part);
    }
  });
});

describe("buildEmail", () => {
  const ok = validateBrief({ ...good, buyer: "legal", firm: "Reyes Law", purpose: "Trial" });
  if (!ok.ok) throw new Error("fixture invalid");

  it("addresses the studio, with replies going to the enquirer", () => {
    const mail = buildEmail(ok.brief, { from: "site@example.com", to: ["a@example.com", "b@example.com"], suspectedSpam: false });
    expect(mail.to).toEqual(["a@example.com", "b@example.com"]);
    expect(mail.from).toBe("site@example.com");
    expect(mail.reply_to).toBe("dana@example.com");
    expect(mail.subject).toBe(`New project brief: Law firms (${budgetBands[0]})`);
    expect(mail.text).toContain("Reyes Law");
  });

  it("marks a brief that tripped the hidden field instead of dropping it", () => {
    const mail = buildEmail(ok.brief, { from: "site@example.com", to: ["a@example.com"], suspectedSpam: true });
    expect(mail.subject.startsWith("[Suspected spam] ")).toBe(true);
  });
});

describe("one-line fields", () => {
  it("refuse Unicode line separators as well as ordinary line breaks", () => {
    for (const ch of ["\u2028", "\u2029", "\u0085", "\n", "\r"]) {
      const r = validateBrief({ ...good, company: `Example${ch}Co` });
      expect([JSON.stringify(ch), r.ok]).toEqual([JSON.stringify(ch), false]);
    }
  });
});
