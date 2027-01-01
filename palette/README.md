# Old Singapore palette

![The 16 colours in a row](swatches/all.svg)

Old Singapore is a 16-colour palette for websites, like Nord or Dracula. Its colours come from real objects and places, mostly from 1982 to 1986. They were measured from photos, so they are approximate. Two were set by eye, as marked below.

For plain CSS, copy [palette.css](palette.css) into your site and use it as in `color: var(--phone-key)`.

On a Tailwind 4 site with shadcn/ui set up, add the palette for classes like `bg-phone-orange`:

```sh
npx shadcn@latest add roycehoe/old-singapore/palette
```

[palette.json](palette.json) has the same colours with origin, date and source for other tools.

## Darks and a grey

| | Colour | Hex | Where it comes from | Use |
|---|---|---|---|---|
| ![](swatches/hawker-floor.svg) | Hawker floor | `#201613` | Tiled floor of a Chinatown hawker centre, in shade, 1 July 1984. [National Archives of Singapore](https://www.nas.gov.sg/archivesonline/photographs/record-details/ef4c8761-1161-11e3-83d5-0050568939ad) | Dark page |
| ![](swatches/phone-key.svg) | Phone key | `#352725` | Number keys on the orange coin phone, 1980s. [National Museum of Singapore](https://www.roots.gov.sg/Collection-Landing/listing/1353374) | Text, second button, dark card |
| ![](swatches/magazine-brown.svg) | Magazine brown | `#513538` | Title lettering of Our Home, HDB's magazine, June 1982. [BiblioAsia](https://biblioasia.nlb.gov.sg/vol-14/issue-2/jul-sep-2018/our-home-sweet-home/) | Quieter text, selected row on dark |
| ![](swatches/playground-tile.svg) | Playground tile | `#5b3c14` | Brown tiles around the dragon playground, Bedok, 1982. [Remember Singapore](https://remembersingapore.org/2025/07/31/singapore-recognisable-logos-1) | Table headings |
| ![](swatches/hawker-concrete.svg) | Hawker concrete | `#8f856f` | Concrete floor of a hawker centre, 16 December 1984. [National Archives of Singapore](https://www.nas.gov.sg/archivesonline/photographs/record-details/f131f530-1161-11e3-83d5-0050568939ad) | Sold out, disabled |

## Lights

| | Colour | Hex | Where it comes from | Use |
|---|---|---|---|---|
| ![](swatches/phone-base.svg) | Phone base | `#eee5d6` | Off-white base of the coin phone, 1980s. Set by eye, lighter than the photo, which shows it in shade. [National Museum of Singapore](https://www.roots.gov.sg/Collection-Landing/listing/1353374) | Light page, text on dark |
| ![](swatches/phone-card.svg) | Phone card | `#c5c3b8` | Instruction card on the coin phone, 1980s. Set by eye, greyer than the photo. [National Museum of Singapore](https://www.roots.gov.sg/Collection-Landing/listing/1353374) | Cards |
| ![](swatches/magazine-tan.svg) | Magazine tan | `#d2b183` | Cover of Our Home, HDB's magazine, June 1982. [BiblioAsia](https://biblioasia.nlb.gov.sg/vol-14/issue-2/jul-sep-2018/our-home-sweet-home/) | Selected row, quieter text on dark |

## Accents

| | Colour | Hex | Where it comes from | Use |
|---|---|---|---|---|
| ![](swatches/phone-orange.svg) | Phone orange | `#f39242` | Shell of the coin phone, 1980s. [National Museum of Singapore](https://www.roots.gov.sg/Collection-Landing/listing/1353374) | Main button, top of the page, charts |
| ![](swatches/bus-red.svg) | Bus red | `#980e0d` | Lower half of an SBS double-decker, undated photo of the 1980s livery. [Remember Singapore](https://remembersingapore.org/2011/09/03/taking-an-old-bus-ride/) | Delete button, errors on light |
| ![](swatches/yishun-salmon.svg) | Yishun salmon | `#e9ac98` | Painted wall of an HDB block, Yishun, 1985/86. [HDB Annual Report 1985/86, PDF page 71](https://commons.wikimedia.org/wiki/File:HDB_Annual_Report_1985-1986.pdf) | New, errors on dark, charts |
| ![](swatches/corridor-yellow.svg) | Corridor yellow | `#eccf91` | Wavy corridor walls of an HDB block, Hougang, 1985/86. [HDB Annual Report 1985/86, PDF page 13](https://commons.wikimedia.org/wiki/File:HDB_Annual_Report_1985-1986.pdf) | Warnings, links on dark, charts |
| ![](swatches/sofa-green.svg) | Sofa green | `#adb46b` | Sofa seat in a museum's HDB living room, 1970s to 1980s display. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:HDB_living_room_%281970s_and_1980s%29,_Singapore_History_Gallery,_National_Museum_of_Singapore_-_20151125-01.jpg) | Open, success, charts |
| ![](swatches/orchard-green.svg) | Orchard green | `#287578` | Roof of the Dynasty Hotel, Orchard Road, early 1980s postcard. [Roots, National Heritage Board](https://www.roots.gov.sg/Collection-Landing/listing/1210924) | Charts |
| ![](swatches/dragon-blue.svg) | Dragon blue | `#6e81a7` | Mosaic on the dragon playground, Bedok, 1982. [Remember Singapore](https://remembersingapore.org/2025/07/31/singapore-recognisable-logos-1) | Footer, charts |
| ![](swatches/stamp-violet.svg) | Stamp violet | `#614097` | Total Defence stamp, "We work together", 26 October 1984. [Mystampedia](https://mystampedia.blogspot.com/2023/01/total-defence.html) | Links on light |

## Contrast

- Bus red, Orchard green, Stamp violet and the other darks are too dark for text on Hawker floor, so use them as backgrounds there.
- Stamp violet links are for Phone base; on Phone card they fall just short of the usual 4.5:1 minimum (4.42).
- Phone key text on Dragon blue must be large (3.65).

