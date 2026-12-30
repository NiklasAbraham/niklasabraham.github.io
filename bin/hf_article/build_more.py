"""Rebuild assets/hf-article/more.json with python build_more.py [path/to/ConceptsPlots].

The formats chart uses HFX.data.formats directly from the core figures.
"""
import argparse
import csv
import json
from collections import defaultdict
from datetime import date, timedelta
from math import isclose
from pathlib import Path
from statistics import median

OUT = Path(__file__).resolve().parents[2] / "assets/hf-article/more.json"
DEFAULT = Path("/home/niklas/code/ConceptsPlots")
MODEL_KINDS = ["no base stated", "adapter or LoRA", "GGUF", "other derivative", "merge"]
CLIENTS = ["transformers", "sentence-transformers", "diffusers", "vllm"]


def version_charts(read):
    releases = {r["package"]: r for r in read("releases")}
    weekly = read("weekly")
    indices = {(r["package"], r["end"]): r for r in read("indices")}
    clients = []
    for key in CLIENTS:
        release = releases[key]
        weeks = [[r["end"], float(r["hub_per_day"]), float(r["share"])]
                 for r in weekly if r["series"] == key]
        clients.append(dict(key=key, shipped=release["shipped"], version=release["version"], weeks=weeks))
    # This comparison uses 30-day windows, distinct from the weekly index.
    october = int(indices["sentence-transformers", "2026-10-17"]["model_requests"])

    # Exposure comes from December package downloads. Validate the calculation
    # against every supplied warm fraction, including the net six-tag loss.
    groups = CLIENTS + ["six Python"]
    prediction = {(r["group"], float(r["warm_fraction"])): r for r in read("prediction")
                  if r["group"] in groups and r["cold_weight"] == "1" and r["exposure"] == "30 days"}
    explain = []
    for key in groups:
        r = prediction[key, 0]
        a = float(indices[key, "2026-12-17"]["share"]) if key in CLIENTS else None
        explain.append([key, int(r["july"]), int(r["december"]), a])
    for w in (0, .25, .5, .75, 1):
        losses = [july * a * w for _, july, _, a in explain[:-1]]
        for key, loss in zip(groups, losses + [sum(losses)]):
            if abs(loss - float(prediction[key, w]["predicted_loss"])) > 1:
                raise ValueError(f"Prediction mismatch for {key} at {w}")

    matched = read("matched")
    installs = []
    for key in [*CLIENTS[:3], "llama-cpp-python", "vllm"]:
        pair = sorted((r for r in matched if r["package"] == key), key=lambda r: r["end"])
        if [r["end"] for r in pair] != ["2026-09-24", "2026-12-17"]:
            raise ValueError(f"Unexpected comparison windows for {key}")
        installs.append([key, *[int(r[k]) for k in ("requests", "hub_requests") for r in pair]])

    # Keep both boundaries. The last Chronos reading spans five days.
    audit = read("audit")
    days = {}
    for name, window in [("Alibaba-NLP/gte-multilingual-base", "11-18"),
                         ("argmaxinc/whisperkit-coreml", "10-28"),
                         ("google/electra-base-discriminator", "10-08"),
                         ("autogluon/chronos-2", "11-18")]:
        days[name] = [[r["previous"], r["end"], float(r["per_day"])] for r in audit
                      if r["window"] == window and r["series"] == name and r["per_day"]]
    return dict(clients=dict(series=clients, october=october), explain=explain, installs=installs, days=days)


def rhythm_charts(read):
    groups = {(r["dimension"], r["group"]): r for r in read("groups")}
    weeks = defaultdict(list)
    for r in read("weeks"):
        weeks[r["dimension"], r["group"]].append(
            [r["monday"], *[int(r[d]) for d in ("mon", "tue", "wed", "thu", "fri", "sat", "sun")]]
        )

    # The task includes more repositories than the separate "tiny random" contrast.
    calendar = []
    mondays = [(date(2026, 10, 5) + timedelta(weeks=i)).isoformat() for i in range(11) if i != 7]
    for key in [("task", "test stubs"), ("task", "embeddings"), ("task", "image generation"), ("panel", "all")]:
        rows = sorted(weeks[key])
        if [r[0] for r in rows] != mondays:
            raise ValueError(f"Unexpected calendar weeks for {key}")
        q50 = float(groups[key]["q50"])
        ratios = [1.5 * (r[6] + r[7]) / sum(r[2:5]) for r in rows]
        if not isclose(median(ratios), q50):
            raise ValueError(f"Weekly median differs from rhythm_groups for {key}")
        calendar.append(dict(name=key[1], weeks=rows, q50=q50))

    def summary(r):
        return dict(name=r.get("group") or r["package"], weeks=int(r["weeks"]),
                    **{k: float(r[k]) for k in ("q25", "q50", "q75", "mean_day")})

    tasks = [summary(r) for (dim, name), r in groups.items()
             if dim == "task" and (name == "test stubs" or float(r["mean_day"] or 0) >= 500_000)]
    formats = [summary(groups["format", name]) for name in
               ("safetensors", "GGUF", "PyTorch .bin only", "ONNX", "single file for ComfyUI", "MLX", "Core ML")]
    models = sorted((r for r in read("top40") if int(r["weeks"]) == 10),
                    key=lambda r: int(r["latest_rolling"]), reverse=True)[:18]
    packages = {r["package"]: r for r in read("packages")}
    weekend = dict(packages=[summary(packages[k]) for k in CLIENTS[:2]],
                   tasks=tasks, formats=formats, models=[summary(r) for r in models])
    for key in ("tasks", "formats", "models"):
        weekend[key].sort(key=lambda r: r["q50"])

    christmas = {r["group"]: r["change_pct"] for r in read("christmas_weekdays") if r["dimension"] == "task"}
    home = [dict(name=r["name"], q50=r["q50"], mean_day=r["mean_day"],
                 change_pct=float(christmas[r["name"]])) for r in tasks]
    return dict(calendar=calendar, weekend=weekend, home=home)


def births(rows):
    # Assign the whole week to the month of its Monday. Exclude the partial
    # week dated 28 February and the unfinished month of December.
    months = defaultdict(lambda: defaultdict(int))
    kinds = MODEL_KINDS + ["datasets", "spaces"]
    for row in rows:
        month = row["monday"][:7]
        if "2022-03" <= month <= "2026-11":
            months[month][row["kind"]] += int(row["repositories"])
    if len(months) != 57 or any(set(counts) != set(kinds) for counts in months.values()):
        raise ValueError("Missing or unexpected series in hub_births")
    return [[month, *(counts[k] for k in kinds)] for month, counts in sorted(months.items())]


def build(root):
    def read(name):
        with (root / "blog" / f"{name}.csv").open(encoding="utf-8", newline="") as f:
            return list(csv.DictReader(f))

    def hub(name):
        return read("hub_" + name)

    def counts(row):
        return int(row["repositories"]), int(row["requests_30d"])

    totals = {(r["date"], r["kind"]): counts(r) for r in hub("totals")
              if r["kind"] in ("models", "datasets")}

    def check(rows, date, kind="models"):
        if tuple(map(sum, zip(*(r[-2:] for r in rows)))) != totals[date, kind]:
            raise ValueError(f"Counts do not match {date} {kind} totals")

    tail = {}
    bins = hub("tail")
    for date in ("2026-07-17", "2026-12-17"):
        rows = sorted([int(r["minimum"]), int(r["maximum"]), *counts(r)]
                      for r in bins if r["date"] == date)
        check(rows, date)
        tail[date] = rows

    dec = "2026-12-17"
    licences = {}
    for kind in ("models", "datasets"):
        rows = [[r["value"], *counts(r)] for r in hub("licences")
                if r["date"] == dec and r["kind"] == kind and r["field"] == "licence"
                and r["creation_year"] == "all"]
        check(rows, dec, kind)
        licences[kind] = sorted(rows, key=lambda row: -row[-2])

    publishers = [[r["group"], int(r["publishers"]), *counts(r)]
                  for r in hub("publishers") if r["date"] == dec]
    check(publishers, dec)

    lifetime = sorted(hub("alltime"), key=lambda r: int(r["life_rank"]))[:20]
    datasets = sorted((r for r in hub("datasets") if r["date"] == dec),
                      key=lambda r: int(r["rank"]))[:15]
    # The source's per_million_speakers column measures downloads. Use the
    # count of repositories instead and exclude codes broader than the language.
    languages = [[r["language"], int(r["speakers_m"]), int(r["repositories"])]
                 for r in hub("speakers") if r["date"] == dec and r["kind"] == "models"
                 and r["broader_code"] == "False"]
    return {
        "tail": tail,
        "births": births(hub("births")),
        "alltime": [[r["id"], int(r["downloadsAllTime"]), int(r["rank_30d"]), int(r["downloads"])]
                    for r in lifetime],
        "publishers": sorted(publishers, key=lambda row: -row[-1]),
        "datasets": [[r["id"], r["contents_reading"], int(r["downloads"]),
                      int(r["july_downloads"]) if r["july_downloads"] else None] for r in datasets],
        "speakers": sorted(languages, key=lambda row: -row[2] / row[1]),
        "hublic": licences,
        **version_charts(lambda name: read("versions_" + name)),
        **rhythm_charts(lambda name: read("rhythm_" + name)),
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("concepts", type=Path, nargs="?", default=DEFAULT)
    data = build(parser.parse_args().concepts / "700_outputs/210_hf_downloads")
    raw = json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(",", ":")).encode()
    if len(raw) >= 150_000:
        raise ValueError("more.json must be under 150 KB")
    OUT.write_bytes(raw)
    print(f"{OUT.name} {len(raw):,} bytes")
