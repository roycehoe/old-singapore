"""Check the saved channel counts, optionally remeasuring local photographs."""
import argparse
import hashlib
import json
from pathlib import Path
from statistics import median

HERE = Path(__file__).resolve().parent


def measured_hex(counts):
    channels = []
    for channel in ("red", "green", "blue"):
        values = counts[channel]
        channels.append([int(level) for level, count in values.items() for _ in range(count)])
    if len({len(channel) for channel in channels}) != 1:
        raise ValueError("Channel totals differ")
    return "#" + "".join(f"{int(median(channel)):02x}" for channel in channels)


def check_counts(palette, samples, counts):
    colours = {colour["id"]: colour["hex"] for colour in palette["colours"]}
    if len(colours) != len(palette["colours"]) or colours.keys() != samples.keys() or colours.keys() != counts.keys():
        raise ValueError("Palette, samples and counts must contain the same unique colour IDs")
    for key, sample in samples.items():
        measured = measured_hex(counts[key])
        expected = sample.get("before_adjustment", colours[key])
        if measured != expected:
            raise ValueError(f"{key} measured {measured}, expected {expected}")
        if "before_adjustment" in sample:
            if sample["by_eye"] != colours[key]:
                raise ValueError(f"{key} differs from the recorded hand adjustment")
            print(f"{key} {measured} adjusted by eye to {colours[key]}")
        else:
            print(f"{key} {measured}")


def check_images(folder, files, samples, counts):
    from measure import measure

    for name, info in files.items():
        path = folder / name
        if not path.is_file() and info.get("included"):
            path = HERE / "photos" / name
        if not path.is_file():
            if info.get("included") or folder != HERE / "photos":
                raise FileNotFoundError(path)
            print(f"Skipped {name} (linked only)")
            continue
        if hashlib.sha256(path.read_bytes()).hexdigest() != info["sha256"]:
            raise ValueError(f"{name} is not the working copy used for the palette")
        for key, sample in samples.items():
            if sample["file"] == name and measure(path, info, sample) != counts[key]:
                raise ValueError(f"{key} pixel counts differ from the saved sample")
        print(f"Checked {name}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--images", type=Path, nargs="?", const=HERE / "photos",
                        help="check bundled photos, or supply a directory with all remaining files")
    args = parser.parse_args()
    palette = json.loads((HERE.parent / "palette.json").read_text())
    records = json.loads((HERE / "samples.json").read_text())
    counts = json.loads((HERE / "counts.json").read_text())
    samples = records["samples"]
    if {sample["file"] for sample in samples.values()} != records["files"].keys():
        raise ValueError("Source files and samples disagree")
    check_counts(palette, samples, counts)
    if args.images:
        check_images(args.images, records["files"], samples, counts)
