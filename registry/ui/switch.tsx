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
        "peer group/switch relative slide-switch inline-flex shrink-0 rounded-[7px] font-key font-medium tracking-[0.03em] after:absolute after:-inset-x-3 after:-inset-y-2 outline-offset-2 focus-visible:outline-3 focus-visible:outline-ring aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive data-[size=default]:h-8.5 data-[size=default]:w-20 data-[size=default]:text-[12.5px] data-[size=sm]:h-7 data-[size=sm]:w-16 data-[size=sm]:text-[10px] data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 grid w-1/2 place-items-center text-[#1c2206]"
      >
        ON
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-y-0 right-0 grid w-1/2 place-items-center text-foreground"
      >
        OFF
      </span>
      {/* 2px narrower than half the strip, so a sliver of the other colour always shows. */}
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="slider-cap pointer-events-none absolute -inset-y-[3px] left-0 w-[calc(50%-2px)] rounded-[5px] transition-transform duration-200 data-checked:translate-x-[calc(100%+4px)]"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
