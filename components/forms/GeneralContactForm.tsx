"use client";

import { useCallback, useState } from "react";
import { Field, fieldState, FormNotice } from "@/components/forms/Field";
import { HoneypotField } from "@/components/forms/HoneypotField";
import { TurnstileWidget } from "@/components/forms/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { responseNote } from "@/content/site-content";
import { validateGeneralContact, type FieldErrors } from "@/lib/forms/schema";
import { formsUseMocks, submitGeneralContact } from "@/lib/forms/submit";
import type { GeneralContactFormInput } from "@/types/site";

type FormErrors = FieldErrors<GeneralContactFormInput>;

const initialValues: GeneralContactFormInput = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function GeneralContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [startedAt] = useState(() => Date.now());
  const handleToken = useCallback((token: string | null) => setTurnstileToken(token), []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateGeneralContact(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState("idle");
      return;
    }

    setSubmitState("submitting");

    const result = await submitGeneralContact(values, {
      company_website: honeypot,
      startedAt,
      turnstileToken,
    });

    if (result.state === "error") {
      setSubmitState("error");
      setFeedback(result.message);
      if (result.fieldErrors) {
        setErrors(result.fieldErrors as FormErrors);
      }
      return;
    }

    setSubmitState("success");
    setFeedback(result.message);
    setValues(initialValues);
    setErrors({});
  }

  function updateField<K extends keyof GeneralContactFormInput>(
    key: K,
    value: GeneralContactFormInput[K],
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
        <h2 className="text-2xl">Message sent</h2>
        <FormNotice>
          <p>{feedback}</p>
          <p>{responseNote}</p>
        </FormNotice>
        <div>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setSubmitState("idle");
              setFeedback("");
            }}
          >
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form className="relative grid min-w-0 gap-5" onSubmit={handleSubmit} noValidate>
      <HoneypotField value={honeypot} onChange={setHoneypot} />
      <div className="grid min-w-0 gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Name" error={errors.name}>
          <Input
            {...fieldState("contact-name", errors.name)}
            autoComplete="name"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
          />
        </Field>
        <Field id="contact-email" label="Email" error={errors.email}>
          <Input
            {...fieldState("contact-email", errors.email)}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
          />
        </Field>
      </div>

      <Field id="contact-subject" label="Subject" error={errors.subject}>
        <Input
          {...fieldState("contact-subject", errors.subject)}
          value={values.subject}
          onChange={(event) => updateField("subject", event.target.value)}
        />
      </Field>

      <Field id="contact-message" label="Message" error={errors.message}>
        <Textarea
          {...fieldState("contact-message", errors.message)}
          rows={6}
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
        />
      </Field>

      {submitState === "error" ? <FormNotice tone="error">{feedback}</FormNotice> : null}

      <TurnstileWidget onToken={handleToken} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0 text-sm leading-snug text-ink-muted sm:max-w-[38ch]">
          {formsUseMocks
            ? "Local preview: type “error” in the subject to see the failure state."
            : "We reply from hello@yojilabs.com within two business days."}
        </p>
        <Button type="submit" disabled={submitState === "submitting"} className="max-sm:w-full">
          {submitState === "submitting" ? "Sending" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
