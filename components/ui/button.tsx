import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center border border-transparent font-sans font-medium whitespace-nowrap transition-colors duration-150 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-ink-hover",
        onDark: "bg-surface text-ink hover:bg-oat",
        outline: "border-ink/50 bg-transparent text-ink hover:border-ink",
        link: "underline decoration-ink-muted decoration-1 underline-offset-4 hover:decoration-ink",
      },
      size: {
        default: "min-h-11.5 rounded-sm px-5.5 text-[15px]",
        sm: "min-h-11 rounded-sm px-4 text-sm",
        text: "min-h-11 text-[15px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
