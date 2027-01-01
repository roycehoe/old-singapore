import * as React from "react"

type TiledFooterProps = {
  name: string
  /** Links, shown opposite the name. They are large and bold because small text is hard to read on this blue. */
  children?: React.ReactNode
}

export function TiledFooter({ name, children }: TiledFooterProps) {
  return (
    <footer>
      <div className="bg-dragon-blue px-4.5 pt-6.5 pb-7 text-foreground sm:px-7">
        <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <span className="font-heading text-2xl leading-none tracking-[-0.02em]">
            {name}
          </span>
          <div className="flex flex-wrap gap-x-5.5 gap-y-2 text-[19px] font-bold">
            {children}
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="h-20 bg-tile-brown [background-image:linear-gradient(var(--background)_2px,transparent_2px),linear-gradient(90deg,var(--background)_2px,transparent_2px)] [background-position:50%_0] [background-size:26px_26px]"
      />
    </footer>
  )
}
