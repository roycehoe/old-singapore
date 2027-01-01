"use client"

import * as React from "react"
import { cn } from "cn"
import { Switch as SwitchPrimitive } from "radix-ui"

function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border-[1.5px] border-input bg-key-numeral px-0.5 after:absolute after:-inset-x-3 after:-inset-y-2 outline-offset-2 focus-visible:outline-3 focus-visible:outline-ring aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive data-[size=default]:h-5.5 data-[size=default]:w-9.5 data-[size=sm]:h-4.5 data-[size=sm]:w-7.5 data-checked:bg-sofa-green data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-full bg-secondary transition-transform group-data-[size=default]/switch:size-3.75 group-data-[size=sm]/switch:size-2.75 data-checked:translate-x-4 group-data-[size=sm]/switch:data-checked:translate-x-3"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
