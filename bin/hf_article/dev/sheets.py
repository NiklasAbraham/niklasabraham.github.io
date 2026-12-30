"""Pair mobile and desktop shots for visual review."""

from pathlib import Path

from PIL import Image

folder = Path(__file__).parent / "shots"
groups = [
    "sky",
    "requests library tasks",
    "tree defaults",
    "who",
    "fall movers phase",
    "lines strip",
    "vintage race generations",
    "survival retention",
    "ridge taskband",
    "fit context geo shift",
    "orgs flow eco",
    "own copies languages",
    "quality lic likes",
]
for i, group in enumerate(groups):
    names = group.split()
    out = []
    for name in names:
        pair = [Image.open(folder / f"{name}-{w}.png").convert("RGB") for w in [1280, 390]]
        ratio = (
            min(1, 1550 / max(im.height for im in pair))
            if name == "who"
            else (1 if name == "sky" else 0.78)
        )
        pair = [
            im.resize((round(im.width * ratio), round(im.height * ratio)), Image.Resampling.LANCZOS)
            for im in pair
        ]
        row = Image.new("RGB", (sum(im.width for im in pair) + 8, max(im.height for im in pair)), "#edf0f4")
        row.paste(pair[0])
        row.paste(pair[1], (pair[0].width + 8, 0))
        out.append(row)
    result = Image.new("RGB", (max(r.width for r in out), sum(r.height + 10 for r in out)), "#edf0f4")
    y = 0
    for r in out:
        result.paste(r, (0, y))
        y += r.height + 10
    result.save(folder / f"review-{i}.jpg", quality=92)
