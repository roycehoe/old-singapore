# Palette sources

You can check all 20 colours from the saved measurements. Three photographs are included under their own licences. The other images are linked below.

## Photographs and scans

The two hawker centre photographs are from the Ministry of Information and the Arts Collection, courtesy of National Archives of Singapore. Both records require permission for reproduction. Follow the links to view the photographs.

| Colour | Source | Working image |
|---|---|---|
| Hawker floor | [Hawker Centre and Market at Chinatown](https://www.nas.gov.sg/archivesonline/photographs/record-details/ef4c8761-1161-11e3-83d5-0050568939ad), 1 July 1984. Slide S78517, image 19980005056-0014 | `film_hawker84.jpg` |
| Hawker concrete | [Crowd at a Hawker Centre](https://www.nas.gov.sg/archivesonline/photographs/record-details/f131f530-1161-11e3-83d5-0050568939ad), 16 December 1984. Negative S146138, image 19980006771-0032 | `hawker.jpg` |
| Phone orange, Phone key, Phone base, Phone card | [Coinafon](https://www.roots.gov.sg/Collection-Landing/listing/1353374), National Museum of Singapore, 2016-00644. Gift of Chim Heng Lim | `phone.jpg` |
| Magazine brown, Magazine tan | [Our Home, June 1982](https://biblioasia.nlb.gov.sg/vol-14/issue-2/jul-sep-2018/our-home-sweet-home/), Housing & Development Board. Left cover in the BiblioAsia pair | `our_home_covers.jpg` |
| Playground tile, Dragon blue | [Bedok dragon playground, 1982](https://remembersingapore.org/2012/01/06/our-favourite-playgrounds-of-yesteryears/), National Heritage Board's PICAS via Remember Singapore. [Photograph](https://remembersingapore.org/wp-content/uploads/2012/01/bedok-dragon-playground-19821.jpg), rows 29 to 394 | `dragon.jpg` |
| Bus red | [SBS double-decker](https://remembersingapore.org/2011/09/03/taking-an-old-bus-ride/), Remember Singapore. [Photograph](https://remembersingapore.org/wp-content/uploads/2011/09/old-sbs-double-decker-bus.jpg), cropped to the bus | `bus.jpg` |
| Stamp red, Stamp violet | [Total Defence first day cover](https://mystampedia.blogspot.com/2023/01/total-defence.html), 26 October 1984, My Stampedia. First and third stamps in the strip | `1984_Total_Defence.jpg` |
| Yishun salmon | [HDB Annual Report 1985/86](https://commons.wikimedia.org/wiki/File:HDB_Annual_Report_1985-1986.pdf), PDF page 71. Collection of My Community SG | [Yishun photo](photos/buildings_hdb_pink_yishun.jpg) |
| Corridor yellow | [HDB Annual Report 1985/86](https://commons.wikimedia.org/wiki/File:HDB_Annual_Report_1985-1986.pdf), PDF page 13. Collection of My Community SG | [Hougang photo](photos/buildings_hdb_mint_yellow_hougang.jpg) |
| Leaflet yellow | [What's in a bill?](https://www.roots.gov.sg/Collection-Landing/listing/1322039), National Museum of Singapore, 2014-00632. Yellow panel behind the woman in the [full scan](https://www.roots.gov.sg/api/media/6771b395-dce8-4a26-a556-f1a2c59ddeda/1322039.jpg) | `1322039.jpg` |
| Sofa green | [HDB living room](https://commons.wikimedia.org/wiki/File:HDB_living_room_%281970s_and_1980s%29,_Singapore_History_Gallery,_National_Museum_of_Singapore_-_20151125-01.jpg), National Museum of Singapore, photographed by Jacklee in 2015 | [Sofa photo](photos/sofa.jpg) |
| Shutter green, Awning turquoise | [Chinese shophouses in Chinatown](https://www.roots.gov.sg/Collection-Landing/listing/1191882), National Museum of Singapore, 2008-05319. Postcard captioned "Chinatown by Day" | `gap_postcard_chinatown_by_day.jpg` |
| Orchard green | [Dynasty Hotel above Tangs](https://www.roots.gov.sg/Collection-Landing/listing/1210924), National Museum of Singapore, 2008-05627 | `buildings_dynasty_hotel_green_roof.jpg` |

The three linked working images have [Creative Commons licences](../../THIRD_PARTY_NOTICES.md#palette-photographs). The other ten filenames identify the copies used for measurement. Their publishers' pages may show different sizes or crops.

## Following one colour

Take Phone orange (`#f39242`) in [../palette.json](../palette.json). Its entry in [samples.json](samples.json) is under the key `phone-orange`, which points to `phone.jpg`, a 1200 by 801 working image.

The sample box is `[480, 312, 576, 336]`, measured in pixels from the top left with the right and bottom edges excluded. Split the pixels in that box into four groups of similar pixels, pick the second largest group, and take the median of each channel (red, green and blue) to get `#f39242`.

In [measure.py](measure.py), `groups` is the number of groups of similar colours and `rank` counts from the largest. For grouped samples the script first fits the area within 160 by 160 pixels and uses k-means in the CIELAB colour space. Stamp red and Awning turquoise use the whole sample without grouping. Channel medians round down.

- Hawker floor uses the fourth largest group across the whole picture. The smaller `floor_detail` box marks a patch of shaded floor for comparison.
- Shutter green and Awning turquoise use the postcard's white border as the neutral reference. The sofa image was already corrected against a black-and-white wall print before cropping.
- Phone base was lightened from `#aba193` to `#eee5d6` because the base was in shadow. Phone card was made greyer, from `#cfc1a7` to `#c5c3b8`, with a [second phone in Toa Payoh](https://goodmorningyesterday.blogspot.com/2009/11/humble-coin-phone.html) as a reference.

## Checking the palette

From the repo root, run [check.py](check.py) against [counts.json](counts.json).

```sh
python3 palette/sources/check.py
```

This needs no extra packages. `counts.json` holds only the red, green and blue counts for each sample, with no pixel positions. The script checks all 20 colours against `../palette.json`, including the measured and final values for Phone base and Phone card.

To remeasure the three photos in [photos](photos), run the following command.

```sh
python3 palette/sources/check.py --images
```

To check all 13 images, put the ten other working copies in a separate folder and pass its path after `--images`.

```sh
python3 palette/sources/check.py --images photos
```

Image mode uses NumPy and Pillow (tested with 2.4.6 and 13.0.0 respectively). It checks each file against its SHA-256 fingerprint in `samples.json` before sampling. Neither command downloads images.
