# Coinophone for the terminal

A dark terminal theme using colours from the old Singapore [palette](../palette/README.md).

![Terminal showing ls, git diff and a test run on a dark brown background](screenshot.png)

## iTerm2

Download [Coinophone.itermcolors](Coinophone.itermcolors):

```sh
curl -fLO https://raw.githubusercontent.com/roycehoe/coinophone-theme/master/terminal/Coinophone.itermcolors
```

In iTerm2, open Settings > Profiles > Colors, click Color Presets, choose Import and pick the file, then choose Coinophone from the same menu.

## GNOME Terminal

Download [gnome-terminal.sh](gnome-terminal.sh) and run it:

```sh
curl -fLO https://raw.githubusercontent.com/roycehoe/coinophone-theme/master/terminal/gnome-terminal.sh
sh gnome-terminal.sh
```

This adds a Coinophone profile and changes no other profile. The new profile starts with the default font, and you can choose it from the terminal's menu under Profiles. Running the script again updates the same profile. To remove it, delete the profile in Preferences.

## Ghostty

Save [coinophone.ghostty](coinophone.ghostty) as `~/.config/ghostty/themes/coinophone`:

```sh
mkdir -p ~/.config/ghostty/themes
curl -fLo ~/.config/ghostty/themes/coinophone https://raw.githubusercontent.com/roycehoe/coinophone-theme/master/terminal/coinophone.ghostty
```

Then put `theme = coinophone` in the Ghostty config.

## kitty

Save [coinophone.kitty.conf](coinophone.kitty.conf) in `~/.config/kitty/`:

```sh
curl -fLo ~/.config/kitty/coinophone.kitty.conf https://raw.githubusercontent.com/roycehoe/coinophone-theme/master/terminal/coinophone.kitty.conf
```

Then add `include coinophone.kitty.conf` to `kitty.conf`.

## Alacritty

For Alacritty 0.14 or later, save [coinophone.alacritty.toml](coinophone.alacritty.toml) in `~/.config/alacritty/`:

```sh
curl -fLo ~/.config/alacritty/coinophone.alacritty.toml https://raw.githubusercontent.com/roycehoe/coinophone-theme/master/terminal/coinophone.alacritty.toml
```

Then add this to `alacritty.toml`:

```toml
[general]
import = ["~/.config/alacritty/coinophone.alacritty.toml"]
```

## Windows Terminal

Open `settings.json` from Settings, paste the contents of [coinophone.windows-terminal.json](coinophone.windows-terminal.json) as a new item in the `"schemes"` list, then choose Coinophone under the profile's Appearance > Color scheme.

## Colour slots

| Slot | Normal | Bright |
|---|---|---|
| Black | Phone key | Hawker concrete |
| Red | Stamp red | Yishun salmon |
| Green | Sofa green | Sofa green |
| Yellow | Leaflet yellow | Corridor yellow |
| Blue | Dragon blue | Dragon blue |
| Magenta | Phone orange | Phone orange |
| Cyan | Awning turquoise | Awning turquoise |
| White | Phone card | Phone base |
| Background | Hawker floor | |
| Text | Phone base | |
| Cursor | Phone orange | |
| Selection | Magazine brown | |

The palette has no readable pink or light purple on this background, so Phone orange fills magenta. Green, blue, magenta and cyan are the same in both columns.

## Changing the colours

Edit [palette/palette.json](../palette/palette.json) and run `python3 terminal/build.py` to rewrite the six theme files.
