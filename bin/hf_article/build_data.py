"""Rebuild both blog data sets from the report tables. Requires pandas and pyarrow.

    python build_data.py [path/to/ConceptsPlots]

Adapted from 300_hf_downloads/report_data.py and numbers_common.load. No
report code is executed and all paths below the input directory are read only.
"""

import argparse
import base64
import gzip
import json
from pathlib import Path

import numpy as np
import pandas as pd

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("concepts", type=Path, nargs="?", default=Path("/home/niklas/code/ConceptsPlots"))
O = parser.parse_args().concepts / "700_outputs/210_hf_downloads"
N, MO = O / "numbers", O / "models"
OUT = Path(__file__).resolve().parents[2] / "assets/hf-article"
MN = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
DC = [f"d{m:02}" for m in range(6, 13)]
LLM = ["chat, text only", "chat that sees images", "code"]


def band(params):
    limits = [0, 1e8, 1e9, 4e9, 1e10, 4e10, 1.5e11, 1e13]
    labels = ["under 100M", "100M to 1B", "1 to 4B", "4 to 10B", "10 to 40B", "40 to 150B", "over 150B"]
    return pd.cut(params, limits, labels=labels, right=False).astype(object).fillna("size unknown")


def load():
    # Keep the new name's attributes but add both download histories before ranking.
    panel = pd.read_parquet(O / "panel.parquet")
    renames = pd.read_csv(N / "renames.csv").set_index("old").new.to_dict()
    panel["key"] = panel.id.map(renames).fillna(panel.id)
    totals = panel.groupby("key")[DC].sum()
    merged = (
        panel.assign(cur=panel.id.eq(panel.key))
        .sort_values("cur", ascending=False)
        .drop_duplicates("key")
        .set_index("key")
    )
    merged[DC] = totals
    merged["id"] = merged.index
    merged = merged.reset_index(drop=True)
    for col in DC:
        merged["r" + col[1:]] = merged[col].rank(ascending=False, method="first").astype(int)
    return merged


def encode(data):
    return json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(",", ":")).encode()


def write(name, data):
    raw = encode(data)
    (OUT / name).write_bytes(raw)
    print(f"{name} {len(raw):,} bytes")


def sig(x, n=3):
    return 0 if not x or pd.isna(x) else float(f"{x:.{n}g}")


def dic(series):
    values = series.fillna("")
    names = values.value_counts().index.tolist()
    return names, values.map({x: i for i, x in enumerate(names)}).tolist()


def explorer(t):
    origins = ["unplaced", "Europe", "US", "China", "other"]
    tasks = t.groupby("task").d12.sum().sort_values(ascending=False).index.tolist()
    formats, fmt = dic(t.format)
    countries, country = dic(t.country)
    licences, licence = dic(t.license_class)
    roots, root = dic(t.root.where(t.root != t.id, ""))
    pubs, pub = dic(t.publisher)
    columns = {
        "name": t.id.str.split("/", n=1).str[1].tolist(),
        "pub": pub,
        "dl": t.d12.tolist(),
        "p": [int(sig(x)) for x in t.params],
        "a": [int(sig(x)) for x in t.active],
        "o": [origins.index(x) for x in t.origin],
        "ro": [origins.index(x) for x in t.root_origin],
        "t": [tasks.index(x) for x in t.task],
        "fo": fmt,
        "c": country,
        "l": licence,
        "r": root,
        "live": t.live.fillna(-1).astype(int).tolist(),
        "cr": (pd.to_datetime(t.created.str[:10]) - pd.Timestamp("2020-01-01")).dt.days.tolist(),
    }
    # Repeated model-name fragments dominate the size even with dictionary IDs.
    # Compress just the columns. The browser decodes with native DecompressionStream.
    packed = gzip.compress(encode(columns), compresslevel=6, mtime=0)
    return {
        "months": MN,
        "origins": origins,
        "tasks": tasks,
        "formats": formats,
        "countries": countries,
        "licences": licences,
        "roots": roots,
        "pubs": pubs,
        "columnsGzip": base64.b64encode(packed).decode(),
        "h": t[DC].head(1500).astype(int).values.tolist(),
    }


d = load()
d["llm"] = d.task.isin(LLM)
t = d[d.r12 <= 30000].sort_values("d12", ascending=False).reset_index(drop=True)

G = {}
c = lambda n, p=N: pd.read_csv(p / f"{n}.csv")
# tasks, with the most downloaded models of each
G["tasks"] = [
    {
        "n": k,
        "v": [round(x / 1e6, 1) for x in g[DC].sum()],
        "m": int((g.r12 <= 30000).sum()),
        "top": [
            [r.id, sig(r.d07 / 1e6), sig(r.d12 / 1e6), int(sig(r.params or 0))]
            for r in g.nlargest(8, "d12").itertuples()
        ],
    }
    for k, g in d.groupby("task")
]


# treemap: task -> the biggest originals (with all copies) and the rest
def tree(g):
    q = (
        g.groupby("root")
        .agg(d12=("d12", "sum"), d07=("d07", "sum"), n=("id", "size"))
        .sort_values("d12", ascending=False)
    )
    o = q[12:]
    return [[r.Index, sig(r.d12 / 1e6), sig(r.d07 / 1e6), int(r.n)] for r in q.head(12).itertuples()] + [
        ["all others", sig(o.d12.sum() / 1e6), sig(o.d07.sum() / 1e6), int(o.n.sum())]
    ]


G["tree"] = [{"n": k, "m": tree(g)} for k, g in d.groupby("task") if g.d12.sum() > 5e6]
# movers
mv = {
    "model": [
        [r.id, sig(r.d07 / 1e6), sig(r.d12 / 1e6)]
        for r in d[(d[["d07", "d12"]].max(axis=1) >= 3e6)].itertuples()
    ]
}
for by, lab in (
    ("root", "original with all copies"),
    ("family", "family"),
    ("publisher", "publisher"),
    ("task", "task"),
    ("format", "format"),
    ("band", "size"),
    ("root_origin", "country of the original"),
):
    if by == "band":
        d["band"] = band(d.params)
    g = d.groupby(by)[["d07", "d12"]].sum()
    g = g[g.max(axis=1) >= 3e6]
    mv[lab] = [[i, sig(a / 1e6), sig(b / 1e6)] for i, a, b in zip(g.index, g.d07, g.d12)]
G["movers"] = mv
G["fall"] = [[a.replace("\n", " "), round(b / 1e6)] for a, b in c("plot_waterfall").values]
v = c("plot_vintage")
G["vintage"] = {"x": MN[1:], "s": [[r[0], [round(x / 1e6, 1) for x in r[1:]]] for r in v.values.tolist()]}
# weekly lines
w = pd.read_parquet(N / "weekly.parquet")
S30 = w.pivot(index="id", columns="date", values="roll30").fillna(0)
rt = (
    pd.read_parquet(N / "weekly_rate.parquet")
    .pivot(index="id", columns="week_end", values="per_day")
    .fillna(0)
)
days = list(S30.columns)
pk = d.set_index("id")[DC[1:]].max(axis=1)
ids = [i for i in pk.nlargest(170).index if i in S30.index]
G["lines"] = {
    "days": days,
    "ids": [
        [
            i,
            [sig(x / 1e6) for x in S30.loc[i]],
            [sig(rt.at[i, x] / 1e6) if i in rt.index and x in rt.columns else 0 for x in days[1:]],
        ]
        for i in ids
    ],
}
s = c("plot_stepstrip")
G["strip"] = {
    "days": list(s.columns[1:]),
    "rows": [[r[0], [round(100 * x) for x in r[1:]]] for r in s.values.tolist()],
}
r = c("plot_race")
G["race"] = [
    [k, g.released.iloc[0], [[int(a), sig(b / 1e6)] for a, b in zip(g.day, g.cumulative)]]
    for k, g in r.groupby("root", sort=False)
]
# LLM sizes for the machine calculator: exact sizes where they carry weight, small ones folded into 2 % steps
fit = {}
for m in ("07", "12"):
    q = d[d.llm & d.params.gt(0) & (d["r" + m] <= 30000)]
    q = q.assign(k=np.exp(np.round(np.log(q.params) / 0.02) * 0.02))
    g = q.groupby("k").agg(w=("d" + m, "sum"), n=("id", "size"))
    p = (q.params * q["d" + m]).groupby(q.k).sum() / g.w
    fit[m] = [[int(sig(a, 4)), sig(b / 1e6), int(n)] for a, b, n in zip(p, g.w, g.n) if b > 0]
G["fit"] = fit
g = c("geo_month")
G["geo"] = {
    v: {
        s: [
            [o, [round(100 * x, 1) for x in q[q.origin == o].share]]
            for o in ("US", "China", "Europe", "other", "unplaced")
        ]
        for s, q in gg.groupby("scope")
    }
    for v, gg in g.groupby("view")
}
G["geoM"] = MN
g = c("plot_chinashift")
sh = []
T12 = t.groupby("task")
for o in ("China", "US", "Europe"):
    a = t[t.origin == o].groupby("task").d12.sum()
    b = t[t.root_origin == o].groupby("task").d12.sum()
    tot = T12.d12.sum()
    sh.append(
        [
            o,
            [
                [
                    k,
                    round(100 * a.get(k, 0) / tot[k], 1),
                    round(100 * b.get(k, 0) / tot[k], 1),
                    round(tot[k] / 1e6),
                ]
                for k in g.task
            ],
        ]
    )
G["shift"] = sh
org = (
    t.assign(rp=t.root.str.split("/").str[0])
    .groupby(["root_country", "root_origin", "rp"])
    .agg(d12=("d12", "sum"), n=("id", "size"))
    .reset_index()
)
own = t.groupby("publisher").d12.sum()
G["orgs"] = {
    o: [
        [r.rp, r.root_country, sig(r.d12 / 1e6), sig(own.get(r.rp, 0) / 1e6), int(r.n)]
        for r in org[org.root_origin == o].nlargest(12, "d12").itertuples()
    ]
    for o in ("US", "China", "Europe", "other", "unplaced")
}
eu = t[t.origin == "Europe"].groupby("country").d12.sum()
er = t[t.root_origin == "Europe"].groupby("root_country").d12.sum()
G["eu"] = [
    [k, sig(eu.get(k, 0) / 1e6), sig(er.get(k, 0) / 1e6)]
    for k in eu.add(er, fill_value=0).sort_values(ascending=False).index
]
G["flow"] = [[a, b, f, sig(x / 1e6)] for a, b, f, x in c("plot_flow").values]
fo = d.groupby("format")[DC].sum().sort_values("d12", ascending=False)
G["formats"] = [[k, [round(x / 1e6, 1) for x in r]] for k, r in zip(fo.index, fo.values)]
o = c("plot_ownshare")
G["own"] = [
    [r.root, sig(r.total / 1e6), int(r.copies), round(100 * r.own_share, 1), r.task]
    for r in o.itertuples()
    if r.root != "microsoft/MiniLM-L12-H384-uncased"
]
q = c("plot_copies", MO)
G["copies"] = [
    [
        r.id,
        r.created[5:],
        int(r.downloads),
        {"only compressed": 0, "refusals removed": 1, "other change": 2}[r.kind],
    ]
    for r in q.itertuples()
]
q = c("plot_defaults", MO)
G["defaults"] = [[r.program, r.id, sig(r.d12 / 1e6)] for r in q.itertuples()]
q = c("plot_quality", MO)
G["quality"] = [
    [a, b, sig(x / 1e6), int(sig(p)), sig(y / 1e6)]
    for a, b, x, p, y in q[["id", "mean", "d12", "params", "d09"]].values
]
q = c("plot_likes", MO).nlargest(700, "d12")
G["likes"] = [[a, sig(x / 1e6), int(l), g_[0]] for a, x, l, g_ in q[["id", "d12", "likes", "group"]].values]
q = c("plot_licences", MO)
G["lic"] = [[a, sig(x / 1e6), k] for a, x, k in q[["id", "d12", "terms"]].values]
q = c("plot_library", MO)
G["library"] = [
    [r.lib, sig(r.d09 / 1e6), sig(r.d12 / 1e6), int(r.n), r.top_share_sep] for r in q.itertuples()
]
g = c("deriv_month")
f_ = lambda what, k: [round(100 * x, 1) for x in g[g.what == what][k]]
G["eco"] = [
    ["third-party copies, share of LLMs", f_("third party", "share_llm")],
    ["GGUF, share of LLMs", f_("GGUF", "share_llm")],
    ["GGUF, share of everything", f_("GGUF", "share")],
    ["refusals removed, share of LLMs", f_("uncensored", "share_llm")],
]
ww = json.loads((MO / "whoswho.json").read_text())
x = t.set_index("id")
G["who"] = [
    {
        "id": m["id"],
        "what": m["what"],
        "can": m["can_do"],
        "size": m["size_note"],
        "lic": m["licence_note"],
        "orig": m["original"],
        "lang": m["languages"],
        "why": m["why"],
        "st": m["why_strength"],
        "bad": m["drawbacks"],
        "nxt": m["successor"],
        "src": m["sources"],
        "h": [sig(v / 1e6) for v in x.loc[m["id"], DC[1:]]],
        "task": x.loc[m["id"], "task"],
        "c": m["publisher_country"],
        "cr": str(m["repo_created"])[:10],
    }
    for m in ww
]


# Tables behind the printed plots. Keep the unrounded counts where
# readers can switch between absolute and relative views.
def matrix(name, folder=N):
    frame = c("plot_" + name, folder)
    return {"columns": list(frame.columns[1:]), "rows": frame.values.tolist()}


req = c("plot_requests", MO)
G["requests"] = req.astype(object).where(req.notna(), None).to_dict("records")
# figures.py applies a higher threshold than the prototype CSV.
phase = c("plot_phase")
G["phase"] = phase.loc[phase.d12 > 12_000_000, ["family", "d07", "d12"]].values.tolist()
G["generations"] = matrix("generations")
fade = c("life_fade")
sizes = fade[fade.below == 0.5].set_index("group").models
G["survival"] = [
    {"name": k, "count": int(sizes[k]), "steps": g[["weeks", "share"]].values.tolist()}
    for k, g in c("plot_survival").groupby("group", sort=False)
]
G["retention"] = matrix("retention")
ridge = c("plot_ridge")
G["ridge"] = {
    "x": ridge.log10.unique().tolist(),
    "groups": [
        {"name": name, "values": g.pivot(index="month", columns="log10", values="density").values.tolist()}
        for name, g in ridge.groupby("group", sort=False)
    ],
}
G["taskband"] = matrix("taskband")
G["context"] = matrix("context", MO)
G["languages"] = matrix("languages", MO)

OUT.mkdir(exist_ok=True)
write("figs.json", G)
write("explorer.json", explorer(t))
