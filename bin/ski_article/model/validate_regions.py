"""Mountain region of a ski area, close to the 18 regions of Francois et al. 2023."""
def reg(a):
    c, lo, la, r = a["cc"], a["lon"], a["lat"], a["reg"] or ""
    if c in ("NO", "SE", "FI"): return "Nordic mountains"
    if c == "GB": return "British Isles"
    if c == "AT": return "Alps-Austria"
    if c == "SI": return "Alps-Slovenia"
    if c == "CH" and not r[3:] in ("JU", "NE", "SO", "BL", "AG", "SH", "ZH", "TG"): return "Alps-Switzerland"
    if c == "IT": return "Alps-Italy" if la > 45.4 or (la > 44.0 and lo < 8.3) else ("Western Mediterranean islands" if r[3:] in ("NU", "CT", "PA", "ME") else "Apennines")
    if c == "FR": return {"04": "Alps-France", "05": "Alps-France", "06": "Alps-France", "26": "Alps-France", "38": "Alps-France", "73": "Alps-France", "74": "Alps-France", "09": "Pyrenees", "11": "Pyrenees", "31": "Pyrenees", "64": "Pyrenees", "65": "Pyrenees", "66": "Pyrenees", "2A": "Western Mediterranean islands", "2B": "Western Mediterranean islands", "62": None}.get(r[3:], "French/Swiss middle mountains")
    if c == "CH": return "French/Swiss middle mountains"
    if c == "DE": return "Alps-Germany" if la < 47.85 and lo > 9.6 else ("Central European middle mountains 2" if lo > 11.7 else "Central European middle mountains 1")
    if c in ("CZ",): return "Central European middle mountains 2"
    if c == "PL": return "Central European middle mountains 2" if lo < 17.6 else "Carpathians"
    if c in ("SK", "RO", "UA", "HU"): return "Carpathians"
    if c == "AD": return "Pyrenees"
    if c == "ES": return "Pyrenees" if r[3:] in ("GI", "L", "HU", "B", "NA") else "Iberian mountains"
    if c == "PT": return "Iberian mountains"
    if c in ("BG", "RS", "BA", "HR", "ME", "MK", "GR", "AL", "XK"): return "Balkans/Southeast Europe"
    if c == "TR": return "Turkey"
    if c == "BE": return "Central European middle mountains 1"
