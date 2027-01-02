# Coinophone

A shadcn/ui website template, a 20-colour palette and a terminal theme with the look of Singapore in 1983 to 1986. The name comes from the orange coin phone.

One install of the template sets colours, fonts and 16 parts: 15 restyled shadcn/ui parts (`alert`, `badge`, `button`, `card`, `checkbox`, `dialog`, `dropdown-menu`, `input`, `label`, `select`, `switch`, `table`, `tabs`, `textarea`, `tooltip`) and a new `indicator-panel` that stock shadcn/ui does not have. Other shadcn/ui parts still install the normal way and pick up the colours and fonts.

## Install

On a new Vite or Next.js site with Tailwind 4 and the `@/` import alias set up, run this in the site's folder:

```sh
npx shadcn@latest init roycehoe/coinophone-theme/coinophone -b radix
```

On a site that already uses shadcn/ui with Radix:

```sh
npx shadcn@latest add -o roycehoe/coinophone-theme/coinophone
```

This overwrites your copies of those 15 restyled parts and your theme colours, and adds `indicator-panel`, so commit first.

## Palette

The template takes its main colours from a 20-colour palette and adds extra shades of its own. You can install the palette by itself:

```sh
npx shadcn@latest add roycehoe/coinophone-theme/palette
```

See [the palette](palette/README.md) for where each colour comes from and [the source files](palette/sources/README.md) for the measurements and photo credits.

## Terminal theme

The same colours come as a dark theme for iTerm2, GNOME Terminal, Ghostty, kitty, Alacritty and Windows Terminal. See [terminal/README.md](terminal/README.md) for install steps.

## Page sections

Install any section on its own after the base (for example, `roycehoe/coinophone-theme/hero`):

```sh
npx shadcn@latest add roycehoe/coinophone-theme/<name>
```

- `hero`: top banner with site name, links, heading, button and coiled cord.
- `steps-panel`: numbered boxes, plus four pictograms (`CupPictogram`, `SpeakPictogram`, `PayPictogram`, `CollectPictogram`).
- `hours-window`: smoked window for opening hours, placed across the edge of two colours.
- `tiled-footer`: blue band over brown tiles.

```tsx
import { Hero } from "@/components/hero"
import { CupPictogram, PayPictogram } from "@/components/pictograms"
import { StepsPanel } from "@/components/steps-panel"
import { Button } from "@/components/ui/button"

export function HomeHero() {
  return (
    <Hero
      name="Kopi Corner"
      links={[{ label: "Menu", href: "#menu" }]}
      title="Coffee the way you ask for it"
      text="Kopi and teh, made to order."
      action={
        <Button variant="secondary" asChild>
          <a href="#menu">See the menu</a>
        </Button>
      }
    >
      <StepsPanel
        steps={[
          { icon: <CupPictogram />, label: "Pick a drink" },
          { icon: <PayPictogram />, label: "Pay" },
        ]}
      />
    </Hero>
  )
}
```

See [example/App.tsx](example/App.tsx) for a whole page with every part.

## Example: ticket machine

[![Bak chor mee ticket machine web page](example/ticket-machine/screenshot.png)](https://roycehoe.github.io/coinophone-theme/example/ticket-machine/)

[Try the ticket machine.](https://roycehoe.github.io/coinophone-theme/example/ticket-machine/) It works like a ramen shop ticket machine for a bak chor mee (minced pork noodles) stall, written in plain HTML, CSS and JavaScript instead of React. It uses the theme's colours and key styles. See [example/ticket-machine/README.md](example/ticket-machine/README.md) to change it.

## Things to know

- `Button` variant `"default"` is the orange key, `"secondary"` the black key, `"destructive"` the red key and `"outline"` the cream key. Only `ghost` and `link` are flat.
- A key's front edge hangs 6px below its box (3px for small, 2px for extra small), so leave at least 20px between rows.
- Add the class `[--lift:16px]` to make a key stand taller.
- To change a key's colour, edit the `keycap-orange`, `keycap-black`, `keycap-red` or `keycap-cream` rules in your CSS file. A `bg-` class has no effect on a key.
- `Card` takes `variant="important"` for a black header and footer.
- `IndicatorPanel` shows a green and a red lamp with `ready` and `failed` (`{ label, instruction }`), plus optional `lit` (`"ready"`, `"failed"`, or omitted to leave both dark). Both instructions stay printed; a screen reader hears only the lit one.

```tsx
import { IndicatorPanel } from "@/components/ui/indicator-panel"

<IndicatorPanel
  ready={{ label: "Order ready", instruction: "Collect it at the counter." }}
  failed={{
    label: "Payment failed",
    instruction: "Try another card, or pay at the counter.",
  }}
  lit="ready"
/>
```

- `Alert` is the same panel with one always-lit lamp (green for `"default"`, red for `"destructive"`), for a single message.
- `Switch` fixes `ON` and `OFF` in `registry/ui/switch.tsx`, so edit that file for another language.
- `Checkbox` is a 32px by 18px oval rather than a square.
- There is one look: dark mode uses the same colours.
- Text on the blue footer must be 24px and up, or 19px and up if bold, for contrast (`TiledFooter` sets its links to 19px bold).

## Changing the template

In your own clone, edit `registry/` and `registry.json`, then run `npx shadcn@latest build` to write the install files to `public/r`. Install from your clone with:

```sh
npx shadcn@latest add -o /path/to/coinophone-theme/public/r/coinophone.json
```

## Licence

This template is under the MIT licence; see [LICENSE](LICENSE). The parts in `registry/ui` (except `indicator-panel.tsx`) are modified from shadcn/ui; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for its MIT licence.
