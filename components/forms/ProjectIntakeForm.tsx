"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";
import { Field, fieldState, FormNotice } from "@/components/forms/Field";
import { HoneypotField } from "@/components/forms/HoneypotField";
import { TurnstileWidget } from "@/components/forms/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { fieldClassName, Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BACKTEST_INTEREST, intakeInterests, routes } from "@/content/site-content";
import { validateProjectIntake, type FieldErrors } from "@/lib/forms/schema";
import { submitProjectIntake } from "@/lib/forms/submit";
import type { ProjectIntakeFormInput } from "@/types/site";

type IntakeErrors = FieldErrors<ProjectIntakeFormInput>;

const initialValues: ProjectIntakeFormInput = {
  name: "",
  email: "",
  business: "",
  projectNeeds: "",
};

/** The project type a link asked for, e.g. ?interest=pantry-backtest; anything unknown is none. */
function interestFromQuery(value: string | null) {
  return intakeInterests.some((option) => option.value === value) ? (value ?? "") : "";
}

export function ProjectIntakeForm() {
  const queryInterest = interestFromQuery(useSearchParams().get("interest"));
  const [interest, setInterest] = useState(queryInterest);
  // A link to this same route with another ?interest keeps the form mounted, so the
  // project type has to follow the query; what the visitor has typed stays put.
  const [syncedQueryInterest, setSyncedQueryInterest] = useState(queryInterest);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [startedAt] = useState(() => Date.now());
  const handleToken = useCallback((token: string | null) => setTurnstileToken(token), []);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<IntakeErrors>({});
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");
  const isBacktest = interest === BACKTEST_INTEREST;

  if (queryInterest !== syncedQueryInterest) {
    setSyncedQueryInterest(queryInterest);
    setInterest(queryInterest);
    // Arriving by such a link after sending one request starts a new one.
    if (submitState === "success") {
      setSubmitState("idle");
      setFeedback("");
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateProjectIntake(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState("idle");
      return;
    }

    setSubmitState("submitting");
    const result = await submitProjectIntake(
      values,
      { company_website: honeypot, startedAt, turnstileToken },
      interest || null,
    );
    setFeedback(result.message);
    setSubmitState(result.state);

    if (result.state === "error" && result.fieldErrors) {
      setErrors(result.fieldErrors as IntakeErrors);
    }

    if (result.state === "success") {
      setValues(initialValues);
      setErrors({});
    }
  }

  function updateField<K extends keyof ProjectIntakeFormInput>(
    key: K,
    value: ProjectIntakeFormInput[K],
  ) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));

    if (errors[key]) {
      setErrors((current) => ({
        ...current,
        [key]: undefined,
      }));
    }
  }

  if (submitState === "success") {
    return (
      <div className="grid gap-5">
        <h2 className="text-2xl">Details received</h2>
        <FormNotice>{feedback}</FormNotice>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild className="max-sm:w-full">
            <Link href={routes.startProjectBook}>Book a call</Link>
          </Button>
          <Button asChild variant="outline" className="max-sm:w-full">
            <Link href={routes.pantry}>Explore Pantry</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form className="relative grid min-w-0 gap-5" onSubmit={handleSubmit} noValidate>
      <HoneypotField value={honeypot} onChange={setHoneypot} />
      <div className="grid min-w-0 gap-5 sm:grid-cols-2">
        <Field id="intake-name" label="Name" error={errors.name}>
          <Input
            {...fieldState("intake-name", errors.name)}
            autoComplete="name"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
          />
        </Field>
        <Field id="intake-email" label="Email" error={errors.email}>
          <Input
            {...fieldState("intake-email", errors.email)}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
          />
        </Field>
      </div>

      <Field id="intake-business" label="Business" error={errors.business}>
        <Input
          {...fieldState("intake-business", errors.business)}
          autoComplete="organization"
          value={values.business}
          onChange={(event) => updateField("business", event.target.value)}
        />
      </Field>

      <Field id="intake-interest" label="What kind of project is this?">
        <select
          id="intake-interest"
          value={interest}
          onChange={(event) => setInterest(event.target.value)}
          className={cn(fieldClassName, "h-11.5")}
        >
          {intakeInterests.map((option) => (
            <option key={option.value || "none"} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="intake-needs"
        label={isBacktest ? "Tell us about your restaurant and POS" : "What do you need built?"}
        error={errors.projectNeeds}
      >
        <Textarea
          {...fieldState("intake-needs", errors.projectNeeds)}
          rows={7}
          value={values.projectNeeds}
          onChange={(event) => updateField("projectNeeds", event.target.value)}
        />
      </Field>

      {submitState === "error" ? <FormNotice tone="error">{feedback}</FormNotice> : null}

      <TurnstileWidget onToken={handleToken} />

      <div>
        <Button type="submit" disabled={submitState === "submitting"} className="max-sm:w-full">
          {submitState === "submitting"
            ? "Sending"
            : isBacktest
              ? "Request the backtest"
              : "Send project details"}
        </Button>
      </div>
    </form>
  );
}
