#!/bin/sh
# Adds an "Old Singapore" profile to GNOME Terminal. Your other profiles are not changed.
set -eu

id=5d0c5b0e-1984-4c0a-9d6b-0a1c83868010
list=$(gsettings get org.gnome.Terminal.ProfilesList list)
case $list in
  *"$id"*) ;;
  *"[]") gsettings set org.gnome.Terminal.ProfilesList list "['$id']" ;;
  *) gsettings set org.gnome.Terminal.ProfilesList list "${list%]}, '$id']" ;;
esac

set_key() {
  gsettings set "org.gnome.Terminal.Legacy.Profile:/org/gnome/terminal/legacy/profiles:/:$id/" "$1" "$2"
}
set_key visible-name "Old Singapore"
set_key use-theme-colors false
set_key background-color "#201613"
set_key foreground-color "#eee5d6"
set_key cursor-colors-set true
set_key cursor-background-color "#f39242"
set_key cursor-foreground-color "#201613"
set_key highlight-colors-set true
set_key highlight-background-color "#513538"
set_key highlight-foreground-color "#eee5d6"
set_key palette "['#352725', '#fa3a58', '#adb46b', '#f6d22d', '#6e81a7', '#f39242', '#3d8e9e', '#c5c3b8', '#8f856f', '#e9ac98', '#adb46b', '#eccf91', '#6e81a7', '#f39242', '#3d8e9e', '#eee5d6']"

echo "Added the Old Singapore profile. Choose it from the terminal's menu, under Profiles."
