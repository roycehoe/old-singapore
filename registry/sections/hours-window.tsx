import { cn } from "cn"

type HoursWindowProps = { title: string; text: string; className?: string }

/** Smoked plastic, so what is behind it shows through. Place it across the edge of two colours. */
export function HoursWindow({ title, text, className }: HoursWindowProps) {
  return (
    <div
      className={cn(
        "w-44 rounded-sm border-[1.5px] border-coin-window bg-smoke p-1.5 text-key-numeral",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="h-[31px] bg-[repeating-linear-gradient(rgb(144_125_95/0.75)_0_3px,transparent_3px_7px)]"
      />
      <div className="px-1.5 pt-2.5 pb-1.5">
        <p className="font-heading text-xl leading-[1.1]">{title}</p>
        <p className="text-sm">{text}</p>
      </div>
    </div>
  )
}
