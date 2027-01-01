"""Writes every terminal file in this folder from ../palette/palette.json. Run: python3 terminal/build.py"""
import json
import plistlib
from pathlib import Path

HERE = Path(__file__).parent
TITLE, SLUG = "Old Singapore", "old-singapore"
PROFILE_ID = "5d0c5b0e-1984-4c0a-9d6b-0a1c83868010"  # fixed, so a second run updates the same GNOME profile
HEX = {c["id"]: c["hex"] for c in json.loads((HERE / "../palette/palette.json").read_text())["colours"]}

NAMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"]
NORMAL = ["phone-key", "stamp-red", "sofa-green", "leaflet-yellow", "dragon-blue", "phone-orange", "awning-turquoise", "phone-card"]
BRIGHT = ["hawker-concrete", "yishun-salmon", "sofa-green", "corridor-yellow", "dragon-blue", "phone-orange", "awning-turquoise", "phone-base"]
ANSI = [HEX[c] for c in NORMAL + BRIGHT]
BACKGROUND, FOREGROUND = HEX["hawker-floor"], HEX["phone-base"]
CURSOR, CURSOR_TEXT = HEX["phone-orange"], HEX["hawker-floor"]
SELECTION, SELECTION_TEXT = HEX["magazine-brown"], HEX["phone-base"]


def iterm2():
    def colour(h):
        r, g, b = (int(h[i : i + 2], 16) / 255 for i in (1, 3, 5))
        return {"Alpha Component": 1.0, "Red Component": r, "Green Component": g, "Blue Component": b, "Color Space": "sRGB"}

    slots = {f"Ansi {i} Color": h for i, h in enumerate(ANSI)} | {
        "Background Color": BACKGROUND,
        "Foreground Color": FOREGROUND,
        "Bold Color": FOREGROUND,
        "Link Color": HEX["corridor-yellow"],
        "Cursor Color": CURSOR,
        "Cursor Text Color": CURSOR_TEXT,
        "Selection Color": SELECTION,
        "Selected Text Color": SELECTION_TEXT,
    }
    return plistlib.dumps({k: colour(h) for k, h in slots.items()}).decode()


def ghostty():
    return "\n".join(
        [f"palette = {i}={h}" for i, h in enumerate(ANSI)]
        + [f"background = {BACKGROUND}", f"foreground = {FOREGROUND}", f"cursor-color = {CURSOR}", f"cursor-text = {CURSOR_TEXT}"]
        + [f"selection-background = {SELECTION}", f"selection-foreground = {SELECTION_TEXT}", ""]
    )


def kitty():
    return "\n".join(
        [f"color{i} {h}" for i, h in enumerate(ANSI)]
        + [f"background {BACKGROUND}", f"foreground {FOREGROUND}", f"cursor {CURSOR}", f"cursor_text_color {CURSOR_TEXT}"]
        + [f"selection_background {SELECTION}", f"selection_foreground {SELECTION_TEXT}", f"url_color {HEX['corridor-yellow']}", ""]
    )


def alacritty():
    def table(name, rows):
        return f"[colors.{name}]\n" + "".join(f'{k} = "{h}"\n' for k, h in rows)

    return "\n".join([
        table("primary", [("background", BACKGROUND), ("foreground", FOREGROUND)]),
        table("cursor", [("cursor", CURSOR), ("text", CURSOR_TEXT)]),
        table("selection", [("background", SELECTION), ("text", SELECTION_TEXT)]),
        table("normal", zip(NAMES, ANSI[:8])),
        table("bright", zip(NAMES, ANSI[8:])),
    ])


def windows_terminal():
    names = [n.replace("magenta", "purple") for n in NAMES]
    colours = dict(zip(names + [f"bright{n.title()}" for n in names], ANSI))
    extra = {"background": BACKGROUND, "foreground": FOREGROUND, "cursorColor": CURSOR, "selectionBackground": SELECTION}
    return json.dumps({"name": TITLE} | colours | extra, indent=2) + "\n"


def gnome_terminal():
    return f"""#!/bin/sh
# Adds an "{TITLE}" profile to GNOME Terminal. Your other profiles are not changed.
set -eu

id={PROFILE_ID}
list=$(gsettings get org.gnome.Terminal.ProfilesList list)
case $list in
  *"$id"*) ;;
  *"[]") gsettings set org.gnome.Terminal.ProfilesList list "['$id']" ;;
  *) gsettings set org.gnome.Terminal.ProfilesList list "${{list%]}}, '$id']" ;;
esac

set_key() {{
  gsettings set "org.gnome.Terminal.Legacy.Profile:/org/gnome/terminal/legacy/profiles:/:$id/" "$1" "$2"
}}
set_key visible-name "{TITLE}"
set_key use-theme-colors false
set_key background-color "{BACKGROUND}"
set_key foreground-color "{FOREGROUND}"
set_key cursor-colors-set true
set_key cursor-background-color "{CURSOR}"
set_key cursor-foreground-color "{CURSOR_TEXT}"
set_key highlight-colors-set true
set_key highlight-background-color "{SELECTION}"
set_key highlight-foreground-color "{SELECTION_TEXT}"
set_key palette "{ANSI}"

echo "Added the {TITLE} profile. Choose it from the terminal's menu, under Profiles."
"""


FILES = {
    f"{TITLE}.itermcolors": iterm2,
    f"{SLUG}.ghostty": ghostty,
    f"{SLUG}.kitty.conf": kitty,
    f"{SLUG}.alacritty.toml": alacritty,
    f"{SLUG}.windows-terminal.json": windows_terminal,
    "gnome-terminal.sh": gnome_terminal,
}

if __name__ == "__main__":
    for name, write in FILES.items():
        (HERE / name).write_text(write())
