import * as React from "react"
import { cn } from "cn"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

function PencilShading() {
  return (
    <svg viewBox="0 0 40 26" fill="none" strokeLinecap="round">
      <path
        fill="#4a4648"
        d="M5.5 13.5C6 8 12 4.8 20 4.6S34.6 8 34.8 12.8 28.5 21.3 20 21.4 5.2 18.5 5.5 13.5Z"
      />
      <path
        stroke="#2f2c2e"
        strokeWidth="1.6"
        d="M7 17 13 5.5M11 20 19 4M15.5 21.5 24 4M20.5 22 29 5M26 21.5 33 7.5"
      />
      <path
        stroke="#817c80"
        strokeWidth="0.8"
        d="M9 18.5 16 5.5M14 20.5 21.5 5M18.5 21 26.5 5M24 21 31 7M29.5 19.5 34 10.5"
      />
    </svg>
  )
}

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex h-4.5 w-8 shrink-0 items-center justify-center rounded-[50%] border-[1.5px] border-[#a8502a] bg-[#f6efe2] after:absolute after:-inset-x-3 after:-inset-y-2 outline-offset-2 focus-visible:outline-3 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="pointer-events-none absolute -inset-1.25 transition-none"
      >
        <PencilShading />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
