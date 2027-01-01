import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-20 w-full rounded-lg recessed border border-input bg-key-numeral text-foreground px-3 py-2.5 text-base outline-offset-2 focus-visible:outline-3 focus-visible:outline-ring placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive md:text-[15px]",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
