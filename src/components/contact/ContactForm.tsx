"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/contact/actions";
import Star from "@/components/brand/Star";
import StarLabel from "@/components/ui/StarLabel";
import { budgets, contactMethods, projectTypes } from "@/content/contact";
import {
  type EnquiryErrors,
  type EnquiryValues,
  emptyEnquiry,
  LIMITS,
  needsPhone,
  summarise,
  validateEnquiry,
} from "@/lib/enquiry";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const initialState: EnquiryState = { status: "idle" };

const labelClass = "block text-small font-semibold";
const fieldClass =
  "block min-h-12 w-full rounded-none border-b-[1.5px] bg-transparent py-3 text-lead text-foreground outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-[#7a7972] hover:border-foreground focus:border-sky focus:shadow-[0_1.5px_0_var(--color-sky)]";
const selectClass =
  "cursor-pointer appearance-none bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23101012' stroke-width='1.5'/%3E%3C/svg%3E\")] bg-[length:14px] bg-[right_4px_center] bg-no-repeat pr-9 [&>option]:text-base";

/** Order in which invalid fields receive focus. */
const fieldOrder: (keyof EnquiryValues)[] = [
  "name",
  "email",
  "company",
  "projectType",
  "budget",
  "description",
  "contactMethod",
  "phone",
];

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-small font-medium text-danger">
      {message}
    </p>
  );
}

export default function ContactForm({ initialProjectType = "" }: { initialProjectType?: string }) {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);
  const [values, setValues] = useState<EnquiryValues>({ ...emptyEnquiry, projectType: initialProjectType });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  // The action's last result stays "success" until the next submission, so a
  // local flag lets the visitor return to an empty form.
  const [successDismissed, setSuccessDismissed] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);

  // Stamped after hydration: the server action uses it to spot instant bot submissions.
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  // Move focus to the outcome so screen-reader and keyboard users hear it.
  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const serverErrors = state.status === "error" ? state.errors ?? {} : {};
  const errorFor = (key: keyof EnquiryValues) => errors[key] ?? serverErrors[key];
  const describedBy = (key: keyof EnquiryValues) => (errorFor(key) ? `${key}-error` : undefined);

  const update = <K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      // Stop here — the server action only runs for a valid form.
      event.preventDefault();
      const first = fieldOrder.find((key) => nextErrors[key]);
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setSuccessDismissed(false);
  };

  const replyVia =
    contactMethods.find((method) => method.value === values.contactMethod)?.label.toLowerCase() ?? "email";

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Project enquiry — ${values.name.trim() || "new project"}`
  )}&body=${encodeURIComponent(summarise(values))}`;

  if (state.status === "success" && !successDismissed) {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="surface-blue rounded-card bg-background p-7 outline-none md:p-12"
      >
        <StarLabel starClassName="text-white">Enquiry sent</StarLabel>
        <h2 className="headline mt-4 text-h2">
          Thank you
          {values.name.trim() ? (
            <>
              , <em>{values.name.trim().split(" ")[0]}</em>
            </>
          ) : null}
          .
        </h2>
        <p className="mt-5 max-w-xl text-lead">
          Your project details are with us. We&apos;ll read them properly and
          get back to you by {replyVia === "whatsapp" ? "WhatsApp" : replyVia}
          {values.contactMethod === "email" ? (
            <>
              {" "}at <span className="break-all font-semibold">{values.email.trim()}</span>
            </>
          ) : null}
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setValues({ ...emptyEnquiry });
            setErrors({});
            setSuccessDismissed(true);
          }}
          className="mt-8 inline-flex min-h-11 cursor-pointer items-center text-body font-semibold"
        >
          <span className="link-line">Send another enquiry</span>
        </button>
      </div>
    );
  }

  const showPhone = needsPhone(values.contactMethod);

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={pending}
      aria-describedby="form-note"
      className="flex flex-col gap-10"
    >
      {state.status === "error" ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="rounded-card border-[1.5px] border-danger p-5 outline-none md:p-6"
        >
          <p className="text-body font-semibold">{state.message}</p>
          {state.offerEmail ? (
            <p className="mt-2 text-small text-muted">
              Your details are still in the form. You can{" "}
              <a href={mailtoHref} className="text-foreground underline underline-offset-4 hover:text-muted">
                send them by email instead
              </a>{" "}
              — it reaches the same inbox at {site.email}.
            </p>
          ) : null}
        </div>
      ) : null}

      <p id="form-note" className="text-small text-muted">
        Fields marked <span className="text-foreground">*</span> are required.
      </p>

      {/* Honeypot — invisible to people, irresistible to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name <span className="text-foreground">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-required
            aria-invalid={Boolean(errorFor("name"))}
            aria-describedby={describedBy("name")}
            placeholder="Your name"
            className={cn(fieldClass, errorFor("name") ? "border-danger" : "border-foreground/45")}
          />
          <FieldError id="name-error" message={errorFor("name")} />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Business email <span className="text-foreground">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-required
            aria-invalid={Boolean(errorFor("email"))}
            aria-describedby={describedBy("email")}
            placeholder="you@company.com"
            className={cn(fieldClass, errorFor("email") ? "border-danger" : "border-foreground/45")}
          />
          <FieldError id="email-error" message={errorFor("email")} />
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <label htmlFor="company" className={labelClass}>
            Company or brand <span className="font-normal text-subtle">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={LIMITS.company}
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={Boolean(errorFor("company"))}
            aria-describedby={describedBy("company")}
            placeholder="Company or brand name"
            className={cn(fieldClass, errorFor("company") ? "border-danger" : "border-foreground/45")}
          />
          <FieldError id="company-error" message={errorFor("company")} />
        </div>

        <div>
          <label htmlFor="projectType" className={labelClass}>
            Project type <span className="text-foreground">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={(event) => update("projectType", event.target.value)}
            aria-required
            aria-invalid={Boolean(errorFor("projectType"))}
            aria-describedby={describedBy("projectType")}
            className={cn(
              fieldClass,
              selectClass,
              errorFor("projectType") ? "border-danger" : "border-foreground/45",
              values.projectType ? "text-foreground" : "text-subtle"
            )}
          >
            <option value="">
              Select a project type
            </option>
            {projectTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <FieldError id="projectType-error" message={errorFor("projectType")} />
        </div>
      </div>

      <div>
        <label htmlFor="budget" className={labelClass}>
          Estimated budget <span className="font-normal text-subtle">(optional)</span>
        </label>
        <select
          id="budget"
          name="budget"
          value={values.budget}
          onChange={(event) => update("budget", event.target.value)}
          aria-invalid={Boolean(errorFor("budget"))}
          aria-describedby={describedBy("budget")}
          className={cn(
            fieldClass,
              selectClass,
              "md:max-w-[calc(50%-1rem)]",
            errorFor("budget") ? "border-danger" : "border-foreground/45",
            values.budget ? "text-foreground" : "text-subtle"
          )}
        >
          <option value="">
            Prefer not to say
          </option>
          {budgets.map((budget) => (
            <option key={budget} value={budget}>
              {budget}
            </option>
          ))}
        </select>
        <FieldError id="budget-error" message={errorFor("budget")} />
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          Project description <span className="text-foreground">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={6}
          maxLength={LIMITS.description}
          value={values.description}
          onChange={(event) => update("description", event.target.value)}
          aria-required
          aria-invalid={Boolean(errorFor("description"))}
          aria-describedby={["description-hint", describedBy("description")].filter(Boolean).join(" ")}
          placeholder="Tell us about your business, what you want to build or improve, and anything we should know."
          className={cn(
            fieldClass,
            "resize-y leading-relaxed",
            errorFor("description") ? "border-danger" : "border-foreground/45"
          )}
        />
        <p id="description-hint" className="mt-2 text-right font-mono text-xs tabular-nums text-subtle">
          {values.description.length} / {LIMITS.description}
        </p>
        <FieldError id="description-error" message={errorFor("description")} />
      </div>

      <fieldset aria-describedby={describedBy("contactMethod")}>
        <legend id="contactMethod" tabIndex={-1} className={cn(labelClass, "outline-none")}>
          Preferred contact method <span className="text-foreground">*</span>
        </legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {contactMethods.map((method) => {
            const checked = values.contactMethod === method.value;
            return (
              <label
                key={method.value}
                className={cn(
                  "flex min-h-12 cursor-pointer items-center rounded-full border-[1.5px] px-6 text-body font-semibold transition-colors duration-300",
                  "focus-within:outline focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-foreground",
                  checked
                    ? "border-foreground bg-foreground text-background"
                    : "border-foreground/30 hover:border-foreground"
                )}
              >
                <input
                  type="radio"
                  name="contactMethod"
                  value={method.value}
                  checked={checked}
                  onChange={() => update("contactMethod", method.value)}
                  className="sr-only"
                />
                {method.label}
              </label>
            );
          })}
        </div>
        <FieldError id="contactMethod-error" message={errorFor("contactMethod")} />
      </fieldset>

      {showPhone ? (
        <div className="md:max-w-[calc(50%-1rem)]">
          <label htmlFor="phone" className={labelClass}>
            Phone number <span className="text-foreground">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={LIMITS.phone}
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-required
            aria-invalid={Boolean(errorFor("phone"))}
            aria-describedby={describedBy("phone")}
            placeholder="+91 98765 43210"
            className={cn(fieldClass, errorFor("phone") ? "border-danger" : "border-foreground/45")}
          />
          <FieldError id="phone-error" message={errorFor("phone")} />
        </div>
      ) : null}

      <div className="flex flex-col gap-6 pt-2 sm:flex-row sm:items-center sm:gap-10">
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex min-h-16 cursor-pointer items-center justify-center gap-4 rounded-full bg-sky px-9 text-lead font-semibold text-white transition-colors duration-300 hover:bg-ink disabled:cursor-wait disabled:bg-ink"
        >
          {pending ? "Sending" : "Send enquiry"}
          {pending ? (
            <Star className="w-5 animate-spin motion-reduce:animate-none" />
          ) : (
            <span aria-hidden className="arrow">
              ↗
            </span>
          )}
        </button>
        <p className="text-small text-muted">
          Prefer email?{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-foreground underline underline-offset-4">
            {site.email}
          </a>
        </p>
      </div>
    </form>
  );
}
