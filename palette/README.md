# Coinophone palette

![The 20 colours in a row](swatches/all.svg)

Coinophone is a 20-colour palette from old Singapore for websites and the [terminal theme](../terminal/README.md), like Nord or Dracula. Most colours come from objects and places of 1982 to 1986, or the 1980s where no exact year is known. They were measured from photos, so they are approximate. Phone base and Phone card were adjusted by eye. The sofa photo and Chinatown postcard were colour corrected.

For plain CSS, copy [palette.css](palette.css) into your site and use it as in `color: var(--phone-key)`.

On a Tailwind 4 site with shadcn/ui set up, add the palette for classes like `bg-phone-orange`:

```sh
npx shadcn@latest add roycehoe/coinophone-theme/palette
```

[palette.json](palette.json) has the same colours with origin, date and source for other tools.

See [how the colours were measured](sources/README.md) for the samples, check script and photo credits.

Hawker floor and Hawker concrete come from the Ministry of Information and the Arts Collection, courtesy of National Archives of Singapore.

## Darks and a grey

| | Colour | Hex | Where it comes from | Use |
|---|---|---|---|---|
| ![](swatches/hawker-floor.svg) | Hawker floor | `#201613` | Shadows across a Chinatown hawker centre, including the tiled floor, 1 July 1984. [National Archives of Singapore](https://www.nas.gov.sg/archivesonline/photographs/record-details/ef4c8761-1161-11e3-83d5-0050568939ad) | Dark page |
| ![](swatches/phone-key.svg) | Phone key | `#352725` | Number keys on the orange coin phone, 1980s. [National Museum of Singapore](https://www.roots.gov.sg/Collection-Landing/listing/1353374) | Text, second button, dark card |
| ![](swatches/magazine-brown.svg) | Magazine brown | `#513538` | Title lettering of Our Home, HDB's magazine, June 1982. [BiblioAsia](https://biblioasia.nlb.gov.sg/vol-14/issue-2/jul-sep-2018/our-home-sweet-home/) | Quieter text, selected row on dark |
| ![](swatches/playground-tile.svg) | Playground tile | `#5b3c14` | Brown tiles around the dragon playground, Bedok, 1982. [Remember Singapore](https://remembersingapore.org/2012/01/06/our-favourite-playgrounds-of-yesteryears/) | Table headings |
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
| ![](swatches/stamp-red.svg) | Stamp red | `#fa3a58` | Total Defence stamp, "This is our country", 26 October 1984. [Mystampedia](https://mystampedia.blogspot.com/2023/01/total-defence.html) | Errors on dark page |
| ![](swatches/yishun-salmon.svg) | Yishun salmon | `#e9ac98` | Painted wall of an HDB block, Yishun, 1985/86. [HDB Annual Report 1985/86, PDF page 71](https://commons.wikimedia.org/wiki/File:HDB_Annual_Report_1985-1986.pdf) | New, charts |
| ![](swatches/corridor-yellow.svg) | Corridor yellow | `#eccf91` | Wavy corridor walls of an HDB block, Hougang, 1985/86. [HDB Annual Report 1985/86, PDF page 13](https://commons.wikimedia.org/wiki/File:HDB_Annual_Report_1985-1986.pdf) | Warnings on light, links on dark, charts |
| ![](swatches/leaflet-yellow.svg) | Leaflet yellow | `#f6d22d` | Public Utilities Board leaflet, "What's in a bill?", about the 1980s. [Roots, National Heritage Board](https://www.roots.gov.sg/Collection-Landing/listing/1322039) | Warnings on dark |
| ![](swatches/sofa-green.svg) | Sofa green | `#adb46b` | Sofa seat in a museum's HDB living room, 1970s to 1980s display. Colour corrected against a wall print. [Jacklee, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:HDB_living_room_%281970s_and_1980s%29,_Singapore_History_Gallery,_National_Museum_of_Singapore_-_20151125-01.jpg) | Open, success on dark, charts |
| ![](swatches/shutter-green.svg) | Shutter green | `#396558` | Upstairs shophouse shutters on the postcard "Chinatown by Day", about the 1980s. Photo corrected against the white border, though printing may have shifted the colour. [Roots, National Heritage Board](https://www.roots.gov.sg/Collection-Landing/listing/1191882) | Success on light |
| ![](swatches/orchard-green.svg) | Orchard green | `#287578` | Roof of the Dynasty Hotel, Orchard Road, early 1980s postcard. [Roots, National Heritage Board](https://www.roots.gov.sg/Collection-Landing/listing/1210924) | Charts |
| ![](swatches/awning-turquoise.svg) | Awning turquoise | `#3d8e9e` | Shop awning on the postcard "Chinatown by Day", about the 1980s. Photo corrected against the white border, though printing may have shifted the colour. [Roots, National Heritage Board](https://www.roots.gov.sg/Collection-Landing/listing/1191882) | Folder names and highlights on dark page |
| ![](swatches/dragon-blue.svg) | Dragon blue | `#6e81a7` | Mosaic on the dragon playground, Bedok, 1982. [Remember Singapore](https://remembersingapore.org/2012/01/06/our-favourite-playgrounds-of-yesteryears/) | Footer, charts |
| ![](swatches/stamp-violet.svg) | Stamp violet | `#614097` | Total Defence stamp, "We work together", 26 October 1984. [Mystampedia](https://mystampedia.blogspot.com/2023/01/total-defence.html) | Links on light |

## Contrast

- On Hawker floor, Stamp red (4.90), Awning turquoise (4.69) and Leaflet yellow (11.96) pass the 4.5:1 minimum for text. On Phone key (the dark card), Leaflet yellow passes (9.65), while Stamp red (3.96) and Awning turquoise (3.79) are for large text only.
- Bus red, Shutter green (2.68), Orchard green, Stamp violet and the other darks are too dark for text on Hawker floor, so use them as backgrounds there.
- On Phone base, Shutter green passes for text (5.29). Awning turquoise (3.02), Stamp red (2.89) and Leaflet yellow (1.19) fall short, so those three are for dark pages only.
- Stamp violet links are for Phone base; on Phone card they fall just short of 4.5:1 (4.42).
- Phone key text on Dragon blue must be large (3.65).

