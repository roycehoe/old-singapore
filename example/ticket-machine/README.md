# Ticket machine

A ramen shop ticket machine page for a bak chor mee (minced pork noodles) stall, in plain HTML, CSS and JavaScript (not React) with the theme's colours and key styles. [Live page.](https://roycehoe.github.io/coinophone-theme/example/ticket-machine/)

Press buttons for a bowl, noodles, extras and sides, then eat in or take away. Click the phone or ATM card below to pay, and a ticket laid out like a 1984 Channel 5 programme card prints by itself. Nothing is really paid. The QR code's text says "Not a payment", and there is no connection with NETS (a Singapore payment network) on the tap pad.

## Changing it

Edit `src/`, never `index.html` by hand; menu and prices in cents are in `src/menus/1-bak-chor-mee.js`. Run `python3 build.py` in this folder (Python 3, no packages) to join `registry.json`, `src/` and `fonts/` into `index.html`.

Run `checks/check.sh 728` (wide) and `checks/check.sh 360` (phone) with Playwright's `chrome-headless-shell` or `CHROME` set to one.

## Sources

See [prices.md](prices.md) for prices (checked 2 January 2027; seaweed soup has no current price and copies meatball soup) and [colours.md](colours.md) for colours.
