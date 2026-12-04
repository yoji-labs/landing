"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Field, fieldState, FormNotice } from "@/components/forms/Field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockBookingAvailability, submitMockBooking } from "@/lib/mocks/mock-booking";
import type {
  BookingSubmissionInput,
  MockBookingSlot,
  MockSubmissionResult,
} from "@/types/site";

type BookingErrors = Partial<Record<keyof BookingSubmissionInput, string>>;

const initialValues: BookingSubmissionInput = {
  slotId: "",
  name: "",
  email: "",
  business: "",
};

function validate(values: BookingSubmissionInput) {
  const errors: BookingErrors = {};

  if (!values.slotId) {
    errors.slotId = "Please choose a time first.";
  }
  if (!values.name.trim()) {
    errors.name = "Please share your name.";
  }
  if (!values.email.trim()) {
    errors.email = "Please share your email.";
  }
  if (!values.business.trim()) {
    errors.business = "Please share your business.";
  }

  return errors;
}

export function BookCallMockForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] =
    useState<MockSubmissionResult<{ slotId: string; slotLabel: string; dayLabel: string; dateLabel: string } | null> | null>(
      null,
    );

  const selectedSlot = mockBookingAvailability
    .flatMap((day) => day.slots)
    .find((slot) => slot.id === values.slotId);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState("idle");
      return;
    }

    setSubmitState("submitting");
    const result = await submitMockBooking(values);
    setFeedback(result);
    setSubmitState(result.state);
  }

  function updateField<K extends keyof BookingSubmissionInput>(
    key: K,
    value: BookingSubmissionInput[K],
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

  function selectSlot(slot: MockBookingSlot) {
    updateField("slotId", slot.id);
  }

  if (submitState === "success" && feedback?.payload) {
    return (
      <div className="grid gap-5">
        <h2 className="text-2xl">Call booked</h2>
        <FormNotice>
          <p className="font-medium text-ink">
            {feedback.payload.dayLabel}, {feedback.payload.dateLabel} at {feedback.payload.slotLabel}
          </p>
          <p>{feedback.message}</p>
        </FormNotice>
        <div>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setValues(initialValues);
              setErrors({});
              setFeedback(null);
              setSubmitState("idle");
            }}
          >
            Book another mock slot
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-w-0 gap-6">
      <h2 className="text-2xl">Mock availability</h2>

      <div className="grid gap-5">
        {mockBookingAvailability.map((day) => (
          <div key={day.id} className="grid gap-3 border-t border-rule pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-lg">{day.label}</h3>
              <p className="text-sm text-ink-muted">{day.dateLabel}</p>
            </div>

            <div className="flex min-w-0 flex-wrap gap-2.5">
              {day.slots.map((slot) => {
                const isActive = values.slotId === slot.id;

                return (
                  <button
                    key={slot.id}
                    type="button"
                    aria-pressed={isActive}
                    className={cn(
                      "min-h-11 rounded-sm border px-4 text-sm font-medium transition-colors max-sm:w-full",
                      isActive
                        ? "border-ink bg-ink text-surface"
                        : "border-rule bg-surface text-ink hover:border-ink",
                    )}
                    onClick={() => selectSlot(slot)}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {selectedSlot ? (
        <form className="grid min-w-0 gap-5 border-t border-rule pt-6" onSubmit={handleSubmit} noValidate>
          <p className="text-[15px] font-medium text-ink">Selected: {selectedSlot.label}</p>

          <div className="grid min-w-0 gap-5 sm:grid-cols-2">
            <Field id="booking-name" label="Name" error={errors.name}>
              <Input
                {...fieldState("booking-name", errors.name)}
                autoComplete="name"
                value={values.name}
                onChange={(event) => updateField("name", event.target.value)}
              />
            </Field>
            <Field id="booking-email" label="Email" error={errors.email}>
              <Input
                {...fieldState("booking-email", errors.email)}
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(event) => updateField("email", event.target.value)}
              />
            </Field>
          </div>

          <Field id="booking-business" label="Business" error={errors.business}>
            <Input
              {...fieldState("booking-business", errors.business)}
              autoComplete="organization"
              value={values.business}
              onChange={(event) => updateField("business", event.target.value)}
            />
          </Field>

          {submitState === "error" ? (
            <FormNotice tone="error">{feedback?.message}</FormNotice>
          ) : null}

          <div>
            <Button type="submit" disabled={submitState === "submitting"} className="max-sm:w-full">
              {submitState === "submitting" ? "Booking" : "Confirm mock booking"}
            </Button>
          </div>
        </form>
      ) : (
        <p className="text-[15px] leading-relaxed text-ink-muted">
          Select a mock slot to continue into the booking form.
        </p>
      )}

      {errors.slotId ? <p className="text-sm text-destructive">{errors.slotId}</p> : null}
    </div>
  );
}
