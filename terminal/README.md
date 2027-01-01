# Old Singapore for the terminal

A dark terminal theme that uses the colours from the [palette](../palette/README.md).

![Terminal showing ls, git diff and a test run on a dark brown background](screenshot.png)

## iTerm2

Download [Old Singapore.itermcolors](Old%20Singapore.itermcolors):

```sh
curl -fLo "Old Singapore.itermcolors" https://raw.githubusercontent.com/roycehoe/old-singapore/master/terminal/Old%20Singapore.itermcolors
```

In iTerm2, open Settings > Profiles > Colors, click Color Presets, choose Import and pick the file, then choose Old Singapore from the same menu.

## GNOME Terminal

Download [gnome-terminal.sh](gnome-terminal.sh) and run it:

```sh
curl -fLO https://raw.githubusercontent.com/roycehoe/old-singapore/master/terminal/gnome-terminal.sh
sh gnome-terminal.sh
```

This adds an Old Singapore profile and changes no other profile. The new profile starts with the default font, and you can choose it from the terminal's menu under Profiles. Running the script again updates the same profile. To remove it, delete the profile in Preferences.

## Ghostty

Save [old-singapore.ghostty](old-singapore.ghostty) as `~/.config/ghostty/themes/old-singapore`:

```sh
mkdir -p ~/.config/ghostty/themes
curl -fLo ~/.config/ghostty/themes/old-singapore https://raw.githubusercontent.com/roycehoe/old-singapore/master/terminal/old-singapore.ghostty
```

Then put `theme = old-singapore` in the Ghostty config.

## kitty

Save [old-singapore.kitty.conf](old-singapore.kitty.conf) in `~/.config/kitty/`:

```sh
curl -fLo ~/.config/kitty/old-singapore.kitty.conf https://raw.githubusercontent.com/roycehoe/old-singapore/master/terminal/old-singapore.kitty.conf
```

Then add `include old-singapore.kitty.conf` to `kitty.conf`.

## Alacritty

For Alacritty 0.14 or later, save [old-singapore.alacritty.toml](old-singapore.alacritty.toml) in `~/.config/alacritty/`:

```sh
curl -fLo ~/.config/alacritty/old-singapore.alacritty.toml https://raw.githubusercontent.com/roycehoe/old-singapore/master/terminal/old-singapore.alacritty.toml
```

Then add this to `alacritty.toml`:

```toml
[general]
import = ["~/.config/alacritty/old-singapore.alacritty.toml"]
```

## Windows Terminal

Open `settings.json` from Settings, paste the contents of [old-singapore.windows-terminal.json](old-singapore.windows-terminal.json) as a new item in the `"schemes"` list, then choose Old Singapore under the profile's Appearance > Color scheme.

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
