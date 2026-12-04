import * as React from "react"
import { cn } from "cn"

const fieldClassName =
  "w-full min-w-0 rounded-md border border-input bg-surface px-3.5 text-base text-ink transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink/15 disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-destructive/15"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(fieldClassName, "h-11.5", className)}
      {...props}
    />
  )
}

export { Input, fieldClassName }
