import * as React from "react"

import { Card } from "@/components/ui/card"

type Step = { icon: React.ReactNode; label: string }

/** One row on a wide screen, two to a row on a phone. */
export function StepsPanel({ steps }: { steps: Step[] }) {
  return (
    <Card className="p-0">
      <ol className="grid grid-cols-2 gap-3.5 px-5 pt-6.5 pb-4.5 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none sm:gap-4.5 sm:px-6 sm:pt-7 sm:pb-5.5">
        {steps.map((step, index) => (
          <li
            key={step.label}
            className="flex aspect-square max-h-66 w-full flex-col justify-between rounded-lg border border-border px-2.5 pt-3 pb-2 [&_svg]:h-auto [&_svg]:max-h-38 [&_svg]:w-[54%] [&_svg]:self-center"
          >
            {step.icon}
            <span className="text-[13px]">
              <b className="mr-1.5 text-base">{index + 1}</b>
              {step.label}
            </span>
          </li>
        ))}
      </ol>
    </Card>
  )
}
