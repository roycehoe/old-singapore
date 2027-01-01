import * as React from "react"
import { cn } from "cn"

type Indicator = {
  label: string
  /** Printed under the lamp, so it stays on the panel whether or not the lamp is lit. */
  instruction: string
}

/** One panel with a green and a red lamp. Leave out `lit` to keep both dark. */
function IndicatorPanel({
  className,
  ready,
  failed,
  lit,
  ...props
}: React.ComponentProps<"div"> & {
  ready: Indicator
  failed: Indicator
  lit?: "ready" | "failed"
}) {
  const litIndicator = lit && { ready, failed }[lit]

  return (
    <div
      data-slot="indicator-panel"
      className={cn("lamp-housing w-full rounded-xl p-2.5", className)}
      {...props}
    >
      {/* Both lamps are always on the page, so a screen reader gets only the lit one. */}
      <p role="status" className="sr-only">
        {litIndicator && `${litIndicator.label}. ${litIndicator.instruction}`}
      </p>
      <div
        aria-hidden="true"
        className="grid grid-cols-2 gap-x-2.5 text-center text-sm text-balance"
      >
        <div
          data-lit={lit === "ready"}
          className="lamp lamp-ready grid place-content-center"
        >
          {ready.label}
        </div>
        <div
          data-lit={lit === "failed"}
          className="lamp lamp-failed grid place-content-center"
        >
          {failed.label}
        </div>
        <div className="px-1 pt-2 pb-0.5">{ready.instruction}</div>
        <div className="px-1 pt-2 pb-0.5">{failed.instruction}</div>
      </div>
    </div>
  )
}

export { IndicatorPanel }
