#!/usr/bin/env python3
"""Data for the charts of the part "The phone network" (second round, 1 Jan 2027) -> assets/radio-article/n_charts.json
lines: World Bank / ITU series IT.CEL.SETS for Germany, downloaded to cache/n/wb.json (https://api.worldbank.org/v2/country/DEU/indicator/IT.CEL.SETS?format=json&per_page=100); it counts registered cards until 2009 and about the cards in use, without machines, from 2010 (the 2025 value, 106.4 million, is that of the Jahresbericht 2025, p. 52).
reg: all registered SIM cards, fourth quarter, in thousands, Bundesnetzagentur, Teilnehmerentwicklung im Mobilfunk (key csim), read 1 Jan 2027; 2014 is the sum of the operators, 2026 is the third quarter and not used in the chart.
anetz: Wikipedia (de) A-Netz: 10,784 at the peak in 1971, 787 when it closed in 1977. B-Netz: about 27,000 in 1986 (teltarif), only in the text.
cells: Bundesamt fuer Justiz, Uebersicht Verkehrsdaten 2019 to 2024, section § 100g Abs. 3 StPO, row 4.1 Erstanordnungen, total.
speeds: Ookla Speedtest Awards, Germany, Q1-Q2 2026, median download. talk: Bundesnetzagentur, Jahresbericht Telekommunikation 2025, p. 53."""
import json
from pathlib import Path
H = Path(__file__).resolve().parent
w = json.load(open(H / "cache/n/wb.json"))[1]
lines = sorted([int(r["date"]), int(r["value"])] for r in w if r["value"])
REG = {2002: 59128, 2003: 64839, 2004: 71322, 2005: 79271, 2006: 85652, 2007: 97151, 2008: 107245, 2009: 108255, 2010: 108846, 2011: 114125, 2012: 113158, 2013: 115225, 2014: 112629, 2015: 113825, 2016: 129870, 2017: 132280, 2018: 134521, 2019: 140716, 2020: 150001, 2021: 161312, 2022: 168998, 2023: 185017, 2024: 201335, 2025: 214405}
reg = [r for r in lines if r[0] < 2002] + [[y, v * 1000] for y, v in REG.items()]
lines = [r for r in lines if r[0] >= 2010]
d = {"reg": reg, "anetz": [[1971, 10784], [1977, 787]], "lines": lines, "cells": [[2019, 10402], [2020, 10542], [2021, 10294], [2022, 13814], [2023, 17005], [2024, 17280]],
     "speeds": [["Telekom", 262.92], ["Vodafone", 71.02], ["O2", 53.38], ["1&1", 48.17]],
     "talk": [["Mobile call", 154, 148, 132], ["Landline call", 64, 57, 47], ["App, voice", 175, 197, 198], ["App, video", 176, 184, 189]], "years": [2023, 2024, 2025]}
o = H.parents[1] / "assets/radio-article/n_charts.json"; o.write_text(json.dumps(d, separators=(",", ":"))); print(o, o.stat().st_size, lines[0], lines[-1])
