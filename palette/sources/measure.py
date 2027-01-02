"""Repeat a saved measurement on a working image. Requires NumPy and Pillow."""
from collections import Counter

import numpy as np
from PIL import Image


def linear(rgb):
    v = np.asarray(rgb, dtype=float) / 255
    return np.where(v > 0.04045, ((v + 0.055) / 1.055) ** 2.4, v / 12.92)


def balance(image, neutral):
    white = np.median(linear(image.crop(neutral)).reshape(-1, 3), axis=0)
    v = np.clip(linear(image) * (white.mean() / white), 0, 1)
    rgb = np.where(v > 0.0031308, 1.055 * v ** (1 / 2.4) - 0.055, 12.92 * v)
    return Image.fromarray((rgb * 255).round().astype("uint8"))


def lab(pixels):
    matrix = np.array([[0.4124, 0.3576, 0.1805],
                       [0.2126, 0.7152, 0.0722],
                       [0.0193, 0.1192, 0.9505]])
    xyz = linear(pixels) @ matrix.T / [0.9505, 1, 1.089]
    x, y, z = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116).T
    return np.column_stack([116 * y - 16, 500 * (x - y), 200 * (y - z)])


def groups(pixels, count):
    # The original swatch script used a seeded first centre, then the furthest point.
    points = lab(pixels)
    first = np.random.default_rng(1).choice(len(points))
    centres = points[[first]]
    for _ in range(count - 1):
        distances = ((points[:, None] - centres) ** 2).sum(axis=2)
        centres = np.vstack([centres, points[distances.min(axis=1).argmax()]])
    for _ in range(25):
        labels = ((points[:, None] - centres) ** 2).sum(axis=2).argmin(axis=1)
        for i in range(count):
            members = points[labels == i]
            if len(members):
                centres[i] = members.mean(axis=0)

    def rank(group):
        return round(len(group) / len(pixels), 3), tuple(np.median(group, axis=0).astype(int))

    return sorted([pixels[labels == i] for i in np.unique(labels)], key=rank, reverse=True)


def measure(path, info, sample):
    with Image.open(path) as original:
        image = original.convert("RGB")
    if list(image.size) != info["size"]:
        raise ValueError(f"Unexpected image size for {sample['file']}")
    if "neutral" in info:
        image = balance(image, info["neutral"])
    area = image.crop(sample["box"])
    if sample["groups"] > 1:
        area.thumbnail((160, 160), Image.Resampling.BOX)
    pixels = np.asarray(area).reshape(-1, 3)
    if sample["groups"] > 1:
        pixels = groups(pixels, sample["groups"])[sample["rank"] - 1]
    return {
        channel: {str(level): count for level, count in sorted(Counter(values.tolist()).items())}
        for channel, values in zip(("red", "green", "blue"), pixels.T)
    }
