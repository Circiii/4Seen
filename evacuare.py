"""Evacuare pe zone, din densitatea de acum: ieșirea recomandată, timpul de golire, blocajul, textele pentru
ecrane și stewarzi. Schema amplasamentului e orientativă (nu harta oficială), deci și cifrele.

Cum se calculează:
- mers: viteza Weidmann (1993) la densitatea fiecărei alei; drumul tehnic se ia liber (0,3 p/m²);
- debit: 82 persoane / m lățime / minut (Green Guide, teren plat); capacitatea unei porți sau alei = 82 × lățime;
- golirea unei zone = mers + coadă; coada = oamenii care trec prin cel mai încărcat element de pe traseu
  (poartă sau alee din afara zonei) / capacitatea lui;
- porțile se împart pe tranșe de câte 1.000 de oameni, cu rezervare de capacitate: fiecare tranșă merge la ieșirea
  pe care ar termina cel mai devreme, ținând cont de cei trimiși deja (o zonă mare se poate împărți pe două ieșiri);
- un incident deschis închide aleile din raza lui (~30 m); cine e deja înăuntru iese pe drumul cel mai scurt.
Lățimile porților și ale aleilor sunt presupuse: trebuie măsurate pe teren.
"""
from __future__ import annotations

import heapq
import math

from sitegraph import EDGES, NODES, ZONES, edge_hits, weidmann_speed, zone_of_point

FLOW_PPM = 82  # persoane / m lățime / minut
GREEN_GUIDE_MIN = 8  # reperul Green Guide pentru golire (stadioane)
DANGER_R = 42.0  # unități de schemă (~30 m pe teren, la 0,72 m/u): același cerc ca raza incidentului de pe hartă
SVC_DENS = 0.3  # p/m² pe drumul tehnic
ESCAPE = 20.0  # metrii parcurși în raza în care ești deja costă de 20 de ori: ieși pe drumul cel mai scurt
CHUNK = 1000  # oameni într-o tranșă de alocare
MIN_SHARE = 0.15  # o parte mai mică de 15% dintr-o zonă nu primește ieșire separată (e greu de dirijat)

# ieșiri: lățimi presupuse; assumed = nu apare ca ieșire pentru public pe planul festivalului
EXITS = {
    "G1": {"name": "Poarta principală", "width": 30, "assumed": False},
    "G2": {"name": "Poarta Est", "width": 15, "assumed": False},
    "CAMP": {"name": "Ieșirea camping", "width": 10, "assumed": True},
    "SVE": {"name": "Ieșirea de urgență Est", "width": 10, "assumed": True},
}
# nodul din care pleacă publicul fiecărei zone
ZONE_NODE = {"foh": "FOH", "main": "MC", "s2": "S2F", "barw": "BW", "bare": "BE", "food": "FC", "entr": "PE",
             "toilw": "T1", "toile": "T2", "camp": "CAMP"}
NO_PUBLIC = {"PITW", "PITE", "SVN"}  # pitul și backstage-ul nu sunt căi de evacuare pentru public
# lățimea de trecere a unei legături după tipul zonei prin care trece (m): zonele mari sunt spațiu deschis
# (Main are ~270 m lățime, food court-ul ~185 m), barurile și toaletele sunt culoare; drumul tehnic 8 m
WIDTH = {"stage_front": 60, "stage_crowd": 60, "camping": 40, "food": 50, "entrance": 40, "bar": 15, "toilets": 12}
W_SERVICE = 8

LOS_STEPS = ((0.31, "A"), (0.43, "B"), (0.72, "C"), (1.08, "D"), (2.17, "E"))


def fruin_los(rho):
    """Nivelul de serviciu Fruin pentru alei (A = mers liber, F = blocaj)."""
    for lim, letter in LOS_STEPS:
        if rho <= lim:
            return letter
    return "F"


def key(a, b):
    return (a, b) if a < b else (b, a)


ADJ: dict[str, list[tuple[str, float, str | None]]] = {n: [] for n in NODES}
for _a, _b, _z in EDGES:
    if _a in NO_PUBLIC or _b in NO_PUBLIC:
        continue
    _d = math.hypot(NODES[_a][0] - NODES[_b][0], NODES[_a][1] - NODES[_b][1])
    ADJ[_a].append((_b, _d, _z))
    ADJ[_b].append((_a, _d, _z))
EDGE_ZONE = {key(a, b): z for a, b, z in EDGES}


def edge_width(z):
    return WIDTH[ZONES[z]["type"]] if z else W_SERVICE


def edge_name(k):
    return f"{NODES[k[0]][2]} – {NODES[k[1]][2]}"


WHAT = {"CĂDERE": "căderea", "CONFLICT": "conflictul", "TURBULENȚĂ": "turbulența", "DENSITATE": "aglomerarea",
        "CONTRA-FLUX": "contra-fluxul"}


def danger_of(inc):
    """Raza de evitat în jurul unui incident deschis."""
    what = WHAT.get(inc.get("type"), "incidentul")
    where = inc.get("zone_name")
    return {"id": inc.get("id"), "x": float(inc["x"]), "y": float(inc["y"]), "r": DANGER_R,
            "type": inc.get("type"), "zone": inc.get("zone"), "zone_name": where,
            "label": f"{what} din {where}" if where else what}


def _danger_zone_name(d):
    if d.get("zone_name"):
        return d["zone_name"]
    z = d.get("zone") or zone_of_point(d["x"], d["y"])
    return ZONES[z]["name"] if z in ZONES else "zona incidentului"


def _paths(src, density, dangers):
    """Dijkstra din nodul unei zone spre toate ieșirile. Prin ieșiri nu se trece mai departe.
    → {ieșire: (drum, secunde de mers reale, cost de alegere)}"""
    x, y, _ = NODES[src]
    around = [d for d in dangers if math.hypot(x - d["x"], y - d["y"]) <= d["r"]]

    def price(a, b, d, z):
        t = d / weidmann_speed(density.get(z, 0.5) if z else SVC_DENS)
        hits = edge_hits(a, b, dangers) if dangers else []
        if any(h not in around for h in hits):
            return t, math.inf
        return t, t * ESCAPE if hits else t

    best = {src: 0.0}
    prev: dict[str, tuple[str, float]] = {}
    pq = [(0.0, src)]
    while pq:
        c, u = heapq.heappop(pq)
        if c > best.get(u, math.inf):
            continue
        if u != src and u in EXITS:
            continue
        for v, d, z in ADJ[u]:
            walk, cost = price(u, v, d, z)
            if cost == math.inf:
                continue
            nc = c + cost
            if nc < best.get(v, math.inf):
                best[v] = nc
                prev[v] = (u, walk)
                heapq.heappush(pq, (nc, v))
    out = {}
    for e in EXITS:
        if e not in best or any(math.hypot(NODES[e][0] - d["x"], NODES[e][1] - d["y"]) <= d["r"] for d in dangers):
            continue
        path, walk, n = [e], 0.0, e
        while n != src:
            n, w = prev[n]
            path.append(n)
            walk += w
        path.reverse()
        out[e] = (path, walk, best[e])
    return out, bool(around)


def plan_evacuation(density, dangers=(), share=True, baseline=True):
    """Planul de evacuare pentru toate zonele. density: p/m² pe zonă; dangers: cercuri {x, y, r} de evitat.
    share=False: fiecare zonă merge întreagă la ieșirea cea mai apropiată (reperul de comparație)."""
    dangers = list(dangers)
    zones = {}
    options = {}
    for zid, z in ZONES.items():
        src = ZONE_NODE[zid]
        found, inside = _paths(src, density, dangers)
        rho = float(density.get(zid, 0.5))
        zones[zid] = {"name": z["name"], "node": src, "people": round(rho * z["area"]), "dens": round(rho, 2),
                      "los": fruin_los(rho), "in_danger": inside}
        opts = []
        for e, (path, walk, rank) in sorted(found.items(), key=lambda kv: kv[1][2]):
            uses = [("exit", e)] + [("edge", key(a, b)) for a, b in zip(path, path[1:]) if EDGE_ZONE[key(a, b)] != zid]
            opts.append({"exit": e, "path": path, "walk": walk, "penalty": rank - walk, "uses": uses})
        options[zid] = opts

    cap = {}
    for opts in options.values():
        for o in opts:
            for u in o["uses"]:
                cap[u] = FLOW_PPM * (EXITS[u[1]]["width"] if u[0] == "exit" else edge_width(EDGE_ZONE[u[1]]))

    routed = sorted((zid for zid in ZONES if options[zid]), key=lambda zid: -zones[zid]["people"])
    alloc: dict[str, dict[int, int]] = {zid: {} for zid in routed}
    load: dict = {}

    def finish(o, extra):
        return o["walk"] + o["penalty"] + max((load.get(u, 0) + extra) / cap[u] for u in o["uses"]) * 60

    def send(zid, k, n):
        alloc[zid][k] = alloc[zid].get(k, 0) + n
        for u in options[zid][k]["uses"]:
            load[u] = load.get(u, 0) + n

    def greedy(allowed):
        left = {zid: zones[zid]["people"] for zid in routed}
        while any(left.values()):
            for zid in routed:  # pe rând, câte o tranșă din fiecare zonă: toți pleacă în același timp
                n = min(CHUNK, left[zid])
                if n <= 0:
                    continue
                opts = options[zid]
                send(zid, min(allowed[zid], key=lambda k: finish(opts[k], n)), n)
                left[zid] -= n

    if not share:
        for zid in routed:
            send(zid, 0, zones[zid]["people"])
    else:
        greedy({zid: range(len(options[zid])) for zid in routed})
        # a doua trecere: fiecare zonă păstrează cel mult două ieșiri (fără părți sub 15%), apoi realocăm pe ele
        allowed = {}
        for zid in routed:
            parts = sorted(alloc[zid].items(), key=lambda kv: -kv[1])
            tot = zones[zid]["people"]
            allowed[zid] = [k for k, n in parts[:2] if tot and n / tot >= MIN_SHARE] or [parts[0][0]]
        alloc = {zid: {} for zid in routed}
        load.clear()
        greedy(allowed)

    def queue_of(o):
        return max(load[u] / cap[u] for u in o["uses"]) * 60

    avoid_names = sorted({_danger_zone_name(d) for d in dangers})
    for zid in ZONES:
        z = zones[zid]
        if zid not in alloc:
            z.update({"exit": None, "exit_name": None, "path": [z["node"]], "splits": [], "walk_s": None,
                      "queue_s": None, "clearance_s": None, "meters": 0, "bottleneck": None,
                      "led": f"{z['name']}: rămâneți pe loc și urmați indicațiile stewarzilor.",
                      "steward": f"{z['name']}: nu există traseu sigur. Țineți publicul pe loc și cereți sprijin."})
            continue
        splits = []
        for k, n in sorted(alloc[zid].items(), key=lambda kv: -kv[1]):
            o = options[zid][k]
            q = queue_of(o)
            meters = sum(math.hypot(NODES[a][0] - NODES[c][0], NODES[a][1] - NODES[c][1])
                         for a, c in zip(o["path"], o["path"][1:]))
            splits.append({"exit": o["exit"], "exit_name": EXITS[o["exit"]]["name"], "people": n,
                           "share": round(n / z["people"], 2) if z["people"] else 1.0, "path": o["path"],
                           "walk_s": round(o["walk"]), "queue_s": round(q), "clearance_s": round(o["walk"] + q),
                           "meters": round(meters), "_uses": o["uses"]})
        slow = max(splits, key=lambda sp: sp["clearance_s"])
        b = max((u for sp in splits for u in sp["_uses"]), key=lambda u: load[u] / cap[u])
        for sp in splits:
            del sp["_uses"]
        main = splits[0]
        z.update({"exit": main["exit"], "exit_name": main["exit_name"], "path": main["path"], "splits": splits,
                  "walk_s": slow["walk_s"], "queue_s": slow["queue_s"],
                  "clearance_s": slow["clearance_s"], "meters": main["meters"],
                  "bottleneck": {"id": "|".join(b[1]) if b[0] == "edge" else b[1], "kind": b[0],
                                 "name": EXITS[b[1]]["name"] if b[0] == "exit" else edge_name(b[1]),
                                 "min": round(load[b] / cap[b], 1)}})
        own = z["name"]
        others = [n for n in avoid_names if n != own][:2]
        avoid = f", evitați {' și '.join(others)}" if others else ""
        names = [sp["exit_name"] + (" (urgență)" if EXITS[sp["exit"]]["assumed"] else "") for sp in splits]
        z["led"] = f"{own}: {'îndepărtați-vă calm și ' if z['in_danger'] else ''}ieșiți spre {' sau '.join(names)}{avoid}."
        parts = []
        for sp in splits:
            via = [NODES[n][2] for n in sp["path"][1:-1]][:2]
            via_txt = f" pe la {', '.join(via)}" if via else ""
            pct = f"{round(sp['share'] * 100)}% " if len(splits) > 1 else ""
            parts.append(f"{pct}→ {sp['exit_name']}{via_txt}")
        z["steward"] = (f"{own}: {'; '.join(parts)}. Golire ~{max(1, math.ceil(z['clearance_s'] / 60))} min"
                        f" (blocaj: {z['bottleneck']['name']}).")

    exits = {}
    for eid, e in EXITS.items():
        ppm = FLOW_PPM * e["width"]
        people = load.get(("exit", eid), 0)
        exits[eid] = {"name": e["name"], "width": e["width"], "ppm": ppm, "people": people,
                      "queue_s": round(people / ppm * 60), "assumed": e["assumed"],
                      "x": NODES[eid][0], "y": NODES[eid][1],
                      "open": not any(math.hypot(NODES[eid][0] - d["x"], NODES[eid][1] - d["y"]) <= d["r"]
                                      for d in dangers)}

    total_people = sum(z["people"] for z in zones.values())
    clear = [z["clearance_s"] for z in zones.values() if z["clearance_s"] is not None]
    bn = max(load, key=lambda u: load[u] / cap[u]) if load else None
    plan = {
        "zones": zones, "exits": exits, "people": total_people,
        "total_s": max(clear) if clear else None,
        "bottleneck": None if bn is None else {
            "id": "|".join(bn[1]) if bn[0] == "edge" else bn[1], "kind": bn[0],
            "name": EXITS[bn[1]]["name"] if bn[0] == "exit" else edge_name(bn[1]),
            "people": load[bn], "ppm": cap[bn], "min": round(load[bn] / cap[bn], 1)},
        "width_m": sum(e["width"] for e in EXITS.values()),
        "need_width_m": math.ceil(total_people / (FLOW_PPM * GREEN_GUIDE_MIN)),
        "dangers": [{k: d.get(k) for k in ("id", "x", "y", "r", "type", "zone", "zone_name", "label")} for d in dangers],
        "closed": sorted({key(a, b) for a, b, _ in EDGES if dangers and edge_hits(a, b, dangers)}),
        "flow_ppm": FLOW_PPM,
    }
    if baseline:
        base = plan if not dangers else plan_evacuation(density, (), share, baseline=False)
        plan["baseline_s"] = base["total_s"]
        plan["changed"] = [zid for zid in ZONES if zones[zid]["exit"] != base["zones"][zid]["exit"]]
    return plan
