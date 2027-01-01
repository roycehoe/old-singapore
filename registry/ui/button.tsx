import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-transparent font-key font-medium tracking-[0.01em] whitespace-nowrap select-none outline-offset-2 focus-visible:outline-3 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "keycap keycap-orange text-primary-foreground",
        outline:
          "border-border text-foreground hover:bg-accent aria-expanded:bg-accent",
        secondary: "keycap keycap-black text-secondary-foreground",
        ghost: "text-foreground hover:bg-accent aria-expanded:bg-accent",
        destructive: "keycap keycap-red text-destructive-foreground",
        link: "text-foreground underline decoration-primary decoration-2 underline-offset-4",
      },
      size: {
        default: "h-10.5 gap-2 px-5 text-[17px]",
        xs: "h-7 gap-1 px-2.5 text-xs [--lift:6px] [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8.5 gap-1.5 px-3.5 text-sm [--lift:7px] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 px-6 text-xl",
        icon: "size-10.5",
        "icon-xs": "size-7 [--lift:6px] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8.5 [--lift:7px]",
        "icon-lg": "size-12",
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
