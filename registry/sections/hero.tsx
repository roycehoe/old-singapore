import * as React from "react"

import { CoiledCord } from "@/components/coiled-cord"

type HeroProps = {
  name: string
  links: { label: string; href: string }[]
  title: string
  text: string
  /** The button under the text */
  action?: React.ReactNode
  /** Anything that sits lower in the orange band, such as a steps panel */
  children?: React.ReactNode
}

export function Hero({
  name,
  links,
  title,
  text,
  action,
  children,
}: HeroProps) {
  return (
    <header className="relative overflow-hidden bg-primary px-4.5 pb-15.5 text-primary-foreground sm:px-7">
      <div className="border-b-[1.5px] border-border">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-4 pt-4 pb-3">
          <span className="font-heading text-[26px] leading-none tracking-[-0.03em]">
            {name}
          </span>
          <nav className="flex gap-3.5 text-[15px] font-bold sm:gap-5.5">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="hover:underline">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="relative -mx-4.5 px-4.5 pt-8.5 pb-7.5 sm:-mx-7 sm:px-7">
        <CoiledCord className="absolute top-0 right-0 hidden h-62.5 w-47.5 sm:block" />
        <div className="relative mx-auto max-w-6xl">
          <h1 className="max-w-140 text-[40px] leading-[0.98] tracking-[-0.035em] sm:text-[58px]">
            {title}
          </h1>
          <p className="mt-3.5 mb-5 max-w-140 text-[17px]">{text}</p>
          {action}
        </div>
      </div>
      <div className="mx-auto max-w-6xl">{children}</div>
    </header>
  )
}
