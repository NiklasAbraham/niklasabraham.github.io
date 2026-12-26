"""Labels for the new scenes, drawn by bin/energy_article/grid3d_label.py's functions.  python3 bin/grid_article/grid3d_label.py [scene ...]"""
import importlib.util, pathlib, sys
H = pathlib.Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location("lab", H.parent / "energy_article" / "grid3d_label.py"); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
m.SRC = H / "cache" / "grid3d"; m.DST = H.parents[1] / "assets" / "grid-article" / "media"; m.COL["dc"] = "#A06A12"
m.L = {
    "hvdc": [("ac", "Alternating current in", "three phases, 380 kV", "ehv", (30, -110)), ("trafo", "Converter transformers", "", "ehv", (-330, 130)),
             ("valves", "Valve hall", "stacks of power transistors, hung from the roof", "dc", (-90, -330)), ("reactor", "Smoothing reactors", "", "dc", (-330, 150)),
             ("dcline", "Direct current out", "two conductors, no frequency", "dc", (-60, -190)), ("control", "Control building", "", "", (-300, 70))],
    "machine": [("mass", "Spinning mass", "tonnes of steel at 3,000 rpm", "", ("x:20", "t")), ("stator", "Stator", "three windings, one per phase", "", ("x:480", "t")), ("rotor", "Rotor", "an electromagnet", "lv", (120, -250)),
                ("battery", "Battery", "direct current", "", ("x:960", 260 - 520)), ("inverter", "Inverter", "transistors that imitate three phases", "", ("x:1150", "t")),
                ("bus", "The same three phases", "both feed one grid", "", (-330, 170))],
    "blackstart": [("reservoir", "1 · Stored water", "needs no grid to run downhill", "hv", ("x:150", "t")), ("hydro", "2 · Hydro plant", "starts from its own batteries", "hv", ("x:330", "b")),
                   ("line", "3 · One line made live", "", "ehv", ("x:640", "t")), ("thermal", "4 · A large plant", "gets power for its pumps", "ehv", ("x:950", "t")),
                   ("sub", "5 · Substation", "switches in one block at a time", "hv", ("x:1010", "b")), ("block1", "6 · First districts", "each a step in load", "lv", ("x:1340", "t")), ("dark", "Still waiting", "", "", ("x:1400", "b"))],
    "computers": [("control", "Control centre", "sees and switches the network", "ehv", (-200, 250)), ("telecom", "Telecom link", "", "", (-60, -190)), ("substation", "Substation", "", "hv", (-90, -230)), ("relay", "Protection relays", "act alone, in milliseconds", "hv", (-110, 100)),
                  ("cloud", "Maker's cloud", "updates and remote service", "hv", (-240, -270)), ("wind", "Wind park", "remote maintenance", "mv", ("x:1310", "t")), ("battery", "Battery park", "", "mv", (10, 90)),
                  ("solarpark", "Solar park", "", "mv", (-330, 90)), ("roofs", "Rooftop inverters", "millions of small ones", "lv", (-430, 100)), ("wallbox", "Car chargers", "", "lv", (-260, 170))],
}
for n in sys.argv[1:] or list(m.L): m.label(n)
