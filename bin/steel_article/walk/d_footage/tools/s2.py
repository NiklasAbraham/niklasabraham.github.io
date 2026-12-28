import time,sys,contextlib,io
exec(open("search.py").read().split("typ=sys.argv[1]")[0])
typ=sys.argv[1]
for q in sys.argv[2:]:
    for i in range(3):
        b=io.StringIO()
        with contextlib.redirect_stdout(b): search(q,typ,40)
        o=b.getvalue()
        if "too busy" in o or "429" in o: time.sleep(15); continue
        print("=== ",q); print(o,end="",flush=True); break
    else: print("=== FAIL",q,flush=True)
    time.sleep(6)
