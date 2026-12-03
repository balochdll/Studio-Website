"use client";

import { useId, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { budgetBands, site } from "@/content/site";
import {
  briefToText,
  BUYERS,
  CAD_ANSWERS,
  LEGAL_PURPOSES,
  TIMELINES,
  validateBrief,
  validateStep,
  type BriefErrors,
  type BuyerId,
} from "@/lib/brief";

type Values = {
  buyer: BuyerId | "";
  need: string;
  cad: string;
  firm: string;
  purpose: string;
  neededBy: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  nda: boolean;
  website: string;
};

const EMPTY: Values = { buyer: "", need: "", cad: "", firm: "", purpose: "", neededBy: "", timeline: "", budget: "", name: "", email: "", company: "", phone: "", nda: false, website: "" };
const STEPS = ["What you need", "The details", "Timing and budget", "How to reach you"];

type Status = { kind: "editing" } | { kind: "sending" } | { kind: "sent" } | { kind: "failed"; mailto: string; text: string };

/** Email links longer than this are cut short by some mail programs, so the body is trimmed to fit. */
const MAILTO_BODY_LIMIT = 1400;

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: (ids: { id: string; describedBy?: string }) => ReactNode }) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="small -mt-1">
          {hint}
        </p>
      )}
      {children({ id, describedBy })}
      {error && (
        <p id={`${id}-error`} className="small font-semibold" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Choices({ legend, name, options, value, onChange, error }: { legend: string; name: string; options: readonly { value: string; label: string; note?: string }[]; value: string; onChange: (v: string) => void; error?: string }) {
  const id = useId();
  return (
    <fieldset className="grid gap-3" aria-describedby={error ? `${id}-error` : undefined} data-invalid={error ? true : undefined}>
      <legend className="mb-3 font-semibold">{legend}</legend>
      {options.map((o) => (
        <label key={o.value} className="choice">
          <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
          <span>
            <span className="block font-semibold">{o.label}</span>
            {o.note && <span className="small block">{o.note}</span>}
          </span>
        </label>
      ))}
      {error && (
        <p id={`${id}-error`} className="small font-semibold" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

const input = "field";
const never = () => () => {};

/** The buyer named in the address (`?who=legal`), if it is one we know. */
function buyerFromAddress(): BuyerId | "" {
  const who = new URLSearchParams(window.location.search).get("who");
  return BUYERS.find((b) => b.id === who)?.id ?? "";
}

/**
 * The project brief, four short steps. It asks industrial and legal enquirers
 * the extra questions those projects need. If the site cannot send email, it
 * hands the visitor a ready-written email instead of losing the brief.
 */
export function BriefForm() {
  const [stored, setValues] = useState<Values>(EMPTY);
  // Links from the buyer pages pre-select the first answer; the visitor can still change it.
  const suggested = useSyncExternalStore<BuyerId | "">(never, buyerFromAddress, () => "");
  const [chose, setChose] = useState(false);
  const values: Values = chose ? stored : { ...stored, buyer: suggested };
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<BriefErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "editing" });
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof Values>(key: K, v: Values[K]) => setValues((old) => ({ ...old, [key]: v }));
  const focusHeading = () => requestAnimationFrame(() => heading.current?.focus());

  /** Moves focus to the first field with a problem, so the error is read out and easy to fix. */
  const focusFirstError = () =>
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"], fieldset[data-invalid] input')?.focus());

  function next() {
    const found = validateStep(step, values);
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError();
    setStep((s) => s + 1);
    focusHeading();
  }

  function back() {
    setErrors({});
    setStep((s) => Math.max(0, s - 1));
    focusHeading();
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (step < STEPS.length - 1) return next();
    const result = validateBrief(values);
    if (!result.ok) {
      setErrors(result.errors);
      return focusFirstError();
    }
    if (status.kind === "sending") return;
    setStatus({ kind: "sending" });
    const text = briefToText(result.brief);
    const body = text.length > MAILTO_BODY_LIMIT ? `${text.slice(0, MAILTO_BODY_LIMIT)}\n\n[The rest of the brief was too long for an email link. Please paste it in from the form.]` : text;
    const mailto = `mailto:${site.briefRecipients.join(",")}?subject=${encodeURIComponent("Project brief")}&body=${encodeURIComponent(body)}`;
    try {
      const res = await fetch("/api/brief", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      setStatus(res.ok ? { kind: "sent" } : { kind: "failed", mailto, text });
    } catch {
      setStatus({ kind: "failed", mailto, text });
    }
    focusHeading();
  }

  if (status.kind === "sent") {
    return (
      <div className="grid gap-4" data-brief="sent">
        <h2 ref={heading} tabIndex={-1} className="display display-lg outline-none">
          Brief sent
        </h2>
        <p className="lede">Thank you, {values.name}. Your brief has gone to the studio and a reply will come to {values.email}.</p>
        <div className="flex flex-wrap gap-3">
          {site.bookingUrl && (
            <a className="btn btn-primary" href={site.bookingUrl} target="_blank" rel="noopener">
              Book a call now
            </a>
          )}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setValues(EMPTY);
              setChose(true);
              setStep(0);
              setErrors({});
              setStatus({ kind: "editing" });
              focusHeading();
            }}
          >
            Send another brief
          </button>
        </div>
      </div>
    );
  }

  if (status.kind === "failed") {
    return (
      <div className="grid gap-4" data-brief="failed">
        <h2 ref={heading} tabIndex={-1} className="display display-lg outline-none">
          The brief did not send
        </h2>
        <p className="lede">Nothing is lost. Send the same brief from your own email with the button below, or copy it, or call {site.phone}.</p>
        <div className="flex flex-wrap gap-3">
          <a className="btn btn-primary" href={status.mailto}>
            Send the brief by email
          </a>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(status.text);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
          >
            {copied ? "Copied" : "Copy the brief"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setStatus({ kind: "editing" });
              setCopied(false);
              focusHeading();
            }}
          >
            Go back to the form
          </button>
        </div>
        <label className="grid gap-2">
          <span className="font-semibold">Your brief, to copy if the email button does not open</span>
          <textarea readOnly className="field min-h-[12rem]" value={status.text} data-brief-text />
        </label>
        <p className="small">Send it to {site.briefRecipients.join(" and ")}.</p>
      </div>
    );
  }

  const sending = status.kind === "sending";

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-8" data-brief="editing">
      <div>
        <p className="small tabular font-semibold" aria-live="polite">
          Step {step + 1} of {STEPS.length}
        </p>
        <h2 ref={heading} tabIndex={-1} className="display display-lg mt-2 outline-none">
          {STEPS[step]}
        </h2>
      </div>

      {step === 0 && (
        <Choices
          legend="Which is closest to what you need?"
          name="buyer"
          value={values.buyer}
          onChange={(v) => {
            setChose(true);
            set("buyer", v as BuyerId);
          }}
          error={errors.buyer}
          options={BUYERS.map((b) => ({ value: b.id, label: b.label, note: b.who }))}
        />
      )}

      {step === 1 && (
        <>
          <Field label="What do you need animated?" hint="A few sentences: what it is, who will watch it and what it has to get across." error={errors.need}>
            {({ id, describedBy }) => (
              <textarea id={id} aria-describedby={describedBy} aria-invalid={!!errors.need} className={`${input} min-h-[10rem]`} value={values.need} onChange={(e) => set("need", e.target.value)} maxLength={4000} />
            )}
          </Field>
          {values.buyer === "industrial" && (
            <Choices legend="Do you have CAD models of it?" name="cad" value={values.cad} onChange={(v) => set("cad", v)} error={errors.cad} options={CAD_ANSWERS.map((c) => ({ value: c, label: c }))} />
          )}
          {values.buyer === "legal" && (
            <>
              <Field label="Law firm" error={errors.firm}>
                {({ id, describedBy }) => <input id={id} aria-describedby={describedBy} aria-invalid={!!errors.firm} className={input} value={values.firm} onChange={(e) => set("firm", e.target.value)} autoComplete="organization" />}
              </Field>
              <Choices legend="What is the animation for?" name="purpose" value={values.purpose} onChange={(v) => set("purpose", v)} error={errors.purpose} options={LEGAL_PURPOSES.map((c) => ({ value: c, label: c }))} />
              <Field label="Date it is needed by" hint="Optional. Do not include anything confidential in this form." error={errors.neededBy}>
                {({ id, describedBy }) => <input id={id} type="date" aria-describedby={describedBy} aria-invalid={!!errors.neededBy} className={input} value={values.neededBy} onChange={(e) => set("neededBy", e.target.value)} />}
              </Field>
            </>
          )}
        </>
      )}

      {step === 2 && (
        <>
          <Choices legend="When do you need it?" name="timeline" value={values.timeline} onChange={(v) => set("timeline", v)} error={errors.timeline} options={TIMELINES.map((c) => ({ value: c, label: c }))} />
          <Choices legend={`What is the budget? Projects start at ${site.startingPrice}.`} name="budget" value={values.budget} onChange={(v) => set("budget", v)} error={errors.budget} options={budgetBands.map((c) => ({ value: c, label: c }))} />
        </>
      )}

      {step === 3 && (
        <>
          <Field label="Your name" error={errors.name}>
            {({ id, describedBy }) => <input id={id} aria-describedby={describedBy} aria-invalid={!!errors.name} className={input} value={values.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />}
          </Field>
          <Field label="Email" error={errors.email}>
            {({ id, describedBy }) => <input id={id} type="email" aria-describedby={describedBy} aria-invalid={!!errors.email} className={input} value={values.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />}
          </Field>
          <Field label="Company" hint="Optional" error={errors.company}>
            {({ id, describedBy }) => <input id={id} aria-describedby={describedBy} aria-invalid={!!errors.company} className={input} value={values.company} onChange={(e) => set("company", e.target.value)} autoComplete="organization" />}
          </Field>
          <Field label="Phone" hint="Optional" error={errors.phone}>
            {({ id, describedBy }) => <input id={id} type="tel" aria-describedby={describedBy} aria-invalid={!!errors.phone} className={input} value={values.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" />}
          </Field>
          <label className="choice">
            <input type="checkbox" checked={values.nda} onChange={(e) => set("nda", e.target.checked)} />
            <span>
              <span className="block font-semibold">We need a non-disclosure agreement first</span>
              <span className="small block">We sign one before you send any files.</span>
            </span>
          </label>
          {/* Hidden from people; automated form-fillers complete it and are discarded. */}
          <div aria-hidden className="absolute left-[-200vw] h-0 w-0 overflow-hidden">
            <label>
              Leave this field empty
              <input tabIndex={-1} autoComplete="off" name="kx-leave-empty" value={values.website} onChange={(e) => set("website", e.target.value)} />
            </label>
          </div>
        </>
      )}

      <div className="flex flex-wrap gap-3">
        {step > 0 && (
          <button type="button" className="btn btn-secondary" onClick={back} disabled={sending}>
            Back
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {step < STEPS.length - 1 ? "Continue" : sending ? "Sending" : "Send the brief"}
        </button>
      </div>
    </form>
  );
}
