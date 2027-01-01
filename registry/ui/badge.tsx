import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "group/badge inline-flex h-7 w-fit shrink-0 items-center justify-center gap-1 rounded-md border-3 px-2.5 text-[13px] leading-none font-bold whitespace-nowrap outline-offset-2 focus-visible:outline-3 focus-visible:outline-ring aria-invalid:border-destructive [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "sticker bg-sofa-green text-foreground",
        secondary: "sticker bg-dragon-lit text-foreground",
        destructive: "sticker bg-destructive text-destructive-foreground",
        outline: "sticker bg-[#eee0c2] text-foreground [a]:hover:bg-accent",
        ghost: "border-transparent text-foreground hover:bg-accent",
        link: "border-transparent text-foreground underline decoration-primary decoration-2 underline-offset-4",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
