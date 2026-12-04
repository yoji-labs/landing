import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

interface FieldProps {
  /** Id of the control inside; the error message is `${id}-error`. */
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

/** Label, control and inline error for one form field. */
export function Field({ id, label, error, className, children }: FieldProps) {
  return (
    <div className={cn("grid min-w-0 content-start gap-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm leading-snug text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Props that tie a control to its Field's error message. */
export function fieldState(id: string, error?: string) {
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  } as const;
}

interface FormNoticeProps {
  tone?: "status" | "error";
  className?: string;
  children: ReactNode;
}

/** Outcome of a submission, announced to assistive tech. */
export function FormNotice({ tone = "status", className, children }: FormNoticeProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-md border px-5 py-4 text-[15px] leading-relaxed",
        tone === "error"
          ? "border-destructive/40 bg-surface text-destructive"
          : "border-rule bg-oat text-ink-muted",
        className,
      )}
    >
      {children}
    </div>
  );
}
