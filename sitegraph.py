"""Graful amplasamentului (schemă orientativă Beach, Please!, NU harta oficială).

Unități: metri. Rutare Dijkstra conștientă de densitate: viteza de mers pe fiecare
muchie vine din diagrama fundamentală Weidmann (1993):
    v(ρ) = v0 · (1 − exp(−1.913 · (1/ρ − 1/ρmax))),  v0 = 1.34 m/s, ρmax = 5.4 p/m²
Muchiile de serviciu (drum tehnic, pit) nu trec prin mulțime.
"""
from __future__ import annotations

import heapq
import math

V0 = 1.34
RHO_MAX = 5.4
V_MIN = 0.12  # m/s — echipa tot înaintează, greu, prin mulțime foarte densă
V_SERVICE = 2.2  # m/s — mers alert / alergare ușoară pe drum tehnic gol
AVOID_FACTOR = 2.5  # o alee prin raza altui incident costă de 2,5 ori timpul ei: o ocolim când ocolul e rezonabil
REROUTE_MIN_S = 15.0  # traseul unei echipe pornite se schimbă doar pentru un câștig clar (și ≥ 15% din rest)


def weidmann_speed(rho: float) -> float:
    if rho <= 0.05:
        return V0
    if rho >= RHO_MAX:
        return V_MIN
    v = V0 * (1 - math.exp(-1.913 * (1 / rho - 1 / RHO_MAX)))
    return max(V_MIN, v)


NODES = {
    # porți și intrare
    "G1": (350, 408, "Poarta principală"),
    "G2": (650, 408, "Poarta Est"),
    "PE": (350, 362, "Piața intrării"),
    # centru
    "FC": (335, 278, "Food court"),
    "JW": (205, 232, "Intersecție Vest"),
    "JE": (500, 232, "Intersecție Est"),
    "MC": (350, 175, "Mulțime Main – centru"),
    "MCW": (265, 170, "Mulțime Main – vest"),
    "MCE": (440, 170, "Mulțime Main – est"),
    "FOH": (350, 98, "Fața scenei Main"),
    "FOHW": (285, 100, "Fața scenei – stânga"),
    "FOHE": (418, 100, "Fața scenei – dreapta"),
    "BW": (172, 178, "Bar Vest"),
    "BE": (528, 268, "Bar Est"),
    "S2F": (585, 188, "Fața Scena 2"),
    "T1": (122, 282, "Toalete Vest"),
    "T2": (585, 318, "Toalete Est"),
    "PM1": (182, 72, "Punct medical 1"),
    "PM2": (606, 366, "Punct medical 2"),
    "CAMP": (68, 240, "Camping"),
    # pit (spațiul dintre barieră și scenă) și drum tehnic
    "PITW": (248, 62, "Pit stânga"),
    "PITE": (452, 62, "Pit dreapta"),
    "SVNW": (140, 22, "Drum tehnic NV"),
    "SVN": (350, 12, "Backstage"),
    "SVNE": (560, 22, "Drum tehnic NE"),
    "SVE": (688, 130, "Drum tehnic E"),
    "SVSE": (688, 380, "Drum tehnic SE"),
    "SVW": (132, 120, "Drum tehnic V"),
    "SVSW": (132, 360, "Drum tehnic SV"),
}

# (a, b, zona prin care trece muchia sau None = drum de serviciu)
EDGES = [
    ("G1", "PE", "entr"), ("PE", "FC", "food"), ("FC", "JW", "food"), ("FC", "JE", "food"),
    ("JW", "MCW", "main"), ("JE", "MCE", "main"), ("FC", "MC", "main"), ("MC", "MCW", "main"),
    ("MC", "MCE", "main"), ("MC", "FOH", "foh"), ("MCW", "FOHW", "foh"), ("MCE", "FOHE", "foh"),
    ("FOH", "FOHW", "foh"), ("FOH", "FOHE", "foh"), ("JW", "BW", "barw"), ("BW", "MCW", "barw"),
    ("JE", "BE", "bare"), ("BE", "T2", "toile"), ("JE", "S2F", "s2"), ("S2F", "MCE", "s2"),
    ("JW", "T1", "toilw"), ("T1", "CAMP", "camp"), ("PE", "PM2", "entr"), ("PM2", "T2", "toile"),
    ("PE", "JE", "entr"), ("PE", "JW", "entr"), ("G2", "PM2", "entr"), ("PM1", "BW", "barw"),
    ("PM1", "FOHW", "foh"),
    # serviciu (fără mulțime)
    ("PM1", "SVNW", None), ("SVNW", "PITW", None), ("PITW", "FOHW", None), ("SVNW", "SVN", None),
    ("SVN", "SVNE", None), ("SVNE", "PITE", None), ("PITE", "FOHE", None), ("SVNE", "SVE", None),
    ("SVE", "S2F", None), ("SVE", "SVSE", None), ("SVSE", "PM2", None), ("SVSE", "G2", None),
    ("SVNW", "SVW", None), ("SVW", "PM1", None), ("SVW", "SVSW", None), ("SVSW", "CAMP", None),
    ("SVSW", "G1", None), ("SVW", "BW", None),
]

# zone: poligon (metri), tip, densitate tipică (p/m²)
ZONES = {
    "foh": {"name": "Fața scenei Main", "type": "stage_front",
            "poly": [(240, 55), (460, 55), (480, 130), (220, 130)]},
    "main": {"name": "Mulțime Main Stage", "type": "stage_crowd",
             "poly": [(215, 130), (485, 130), (500, 225), (200, 225)]},
    "s2": {"name": "Scena 2", "type": "stage_front",
           "poly": [(545, 140), (640, 140), (640, 235), (545, 235)]},
    "barw": {"name": "Bar Vest", "type": "bar",
             "poly": [(145, 150), (205, 150), (205, 205), (145, 205)]},
    "bare": {"name": "Bar Est", "type": "bar",
             "poly": [(505, 245), (560, 245), (560, 290), (505, 290)]},
    "food": {"name": "Food court", "type": "food",
             "poly": [(245, 240), (430, 240), (430, 305), (245, 305)]},
    "entr": {"name": "Intrare", "type": "entrance",
             "poly": [(290, 335), (420, 335), (420, 395), (290, 395)]},
    "toilw": {"name": "Toalete Vest", "type": "toilets",
              "poly": [(100, 262), (148, 262), (148, 302), (100, 302)]},
    "toile": {"name": "Toalete Est", "type": "toilets",
              "poly": [(565, 300), (612, 300), (612, 335), (565, 335)]},
    "camp": {"name": "Camping", "type": "camping",
             "poly": [(20, 110), (112, 110), (112, 385), (20, 385)]},
}

STAGES = [
    {"name": "MAIN STAGE", "rect": (290, 22, 120, 30)},
    {"name": "SCENA 2", "rect": (645, 160, 32, 55)},
]


def poly_area(poly):
    a = 0.0
    for i in range(len(poly)):
        x1, y1 = poly[i]
        x2, y2 = poly[(i + 1) % len(poly)]
        a += x1 * y2 - x2 * y1
    return abs(a) / 2


for _z in ZONES.values():
    _z["area"] = poly_area(_z["poly"])


def point_in_poly(x, y, poly):
    inside = False
    j = len(poly) - 1
    for i in range(len(poly)):
        xi, yi = poly[i]
        xj, yj = poly[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi + 1e-9) + xi:
            inside = not inside
        j = i
    return inside


def seg_dist(px, py, ax, ay, bx, by):
    """Distanța de la punctul (px, py) la segmentul A–B."""
    dx, dy = bx - ax, by - ay
    l2 = dx * dx + dy * dy
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / l2)) if l2 else 0.0
    return math.hypot(px - ax - t * dx, py - ay - t * dy)


def edge_hits(a, b, circles):
    """Cercurile (x, y, r) pe care le atinge aleea a–b."""
    ax, ay, _ = NODES[a]
    bx, by, _ = NODES[b]
    return [c for c in circles if seg_dist(c["x"], c["y"], ax, ay, bx, by) <= c["r"]]


def zone_of_point(x, y):
    for zid, z in ZONES.items():
        if point_in_poly(x, y, z["poly"]):
            return zid
    return None


class SiteGraph:
    def __init__(self):
        self.nodes = NODES
        self.adj: dict[str, list[tuple[str, float, str | None]]] = {n: [] for n in NODES}
        for a, b, z in EDGES:
            ax, ay, _ = NODES[a]
            bx, by, _ = NODES[b]
            d = math.hypot(ax - bx, ay - by)
            self.adj[a].append((b, d, z))
            self.adj[b].append((a, d, z))

    def nearest_node(self, x, y, allow_service=False):
        best, bd = None, 1e18
        for n, (nx, ny, _) in self.nodes.items():
            if not allow_service and (n.startswith("SV") or n.startswith("PIT")):
                continue
            d = math.hypot(nx - x, ny - y)
            if d < bd:
                best, bd = n, d
        return best, bd

    def edge_time(self, d, zone, density):
        if zone is None:
            return d / V_SERVICE
        return d / weidmann_speed(density.get(zone, 0.5))

    def cost(self, a, b, d, zone, density, avoid=()):
        """Costul folosit la alegerea drumului: timpul de mers, înmulțit dacă aleea trece prin raza unui incident."""
        t = self.edge_time(d, zone, density)
        return t * AVOID_FACTOR if avoid and edge_hits(a, b, avoid) else t

    def route(self, src, dst, density, aware=True, avoid=()):
        """Dijkstra. aware=False → cel mai scurt drum ca distanță (cum ar alege un om pe hartă).
        avoid: cercuri {x, y, r} în jurul altor incidente; drumul le ocolește, dar secs rămâne timpul real de mers."""
        dist = {src: 0.0}
        prev = {}
        pq = [(0.0, src)]
        while pq:
            c, u = heapq.heappop(pq)
            if u == dst:
                break
            if c > dist.get(u, 1e18):
                continue
            for v, d, z in self.adj[u]:
                w = self.cost(u, v, d, z, density, avoid) if aware else d
                nc = c + w
                if nc < dist.get(v, 1e18):
                    dist[v] = nc
                    prev[v] = u
                    heapq.heappush(pq, (nc, v))
        if dst not in dist:
            return None
        path = [dst]
        while path[-1] != src:
            path.append(prev[path[-1]])
        path.reverse()
        return self.path_stats(path, density)

    def path_stats(self, path, density):
        secs, meters, crowd_m = 0.0, 0.0, 0.0
        legs = []
        for a, b in zip(path, path[1:]):
            for v, d, z in self.adj[a]:
                if v == b:
                    t = self.edge_time(d, z, density)
                    secs += t
                    meters += d
                    if z:
                        crowd_m += d
                    legs.append({"a": a, "b": b, "secs": t, "m": d, "zone": z})
                    break
        return {"path": path, "secs": secs, "meters": meters, "crowd_m": crowd_m, "legs": legs}

    def replan(self, route, leg_i, leg_t, dst, density, avoid=(), min_gain=REROUTE_MIN_S, committed=True):
        """Echipa e pe segmentul leg_i al rutei (leg_t secunde parcurse). Merită alt drum de la capătul
        segmentului, cu densitățile și incidentele de acum? Da → ruta nouă (segmentul început + drumul nou),
        cu motivul în cuvinte; nu → None. committed=False: echipa n-a plecat, se poate schimba tot drumul."""
        legs = route["legs"]
        if leg_i >= len(legs):
            return None
        cur = legs[leg_i]

        def priced(ls):
            return sum(self.cost(l["a"], l["b"], l["m"], l["zone"], density, avoid) for l in ls)

        if not committed:
            rest = legs[leg_i:]
            best = self.route(cur["a"], dst, density, avoid=avoid)
            if not best or priced(rest) - priced(best["legs"]) < max(min_gain, 0.15 * priced(rest)):
                return None
            skip = [l["b"] for l in rest if l["b"] not in best["path"] and l["b"] != dst]
            hit = [c for l in rest for c in edge_hits(l["a"], l["b"], avoid)] if avoid else []
            gain = sum(self.edge_time(l["m"], l["zone"], density) for l in rest) - best["secs"]
            out = dict(best)
            out.update({"why": self._why(skip, hit, rest, density, best["path"], [l["a"] for l in rest]),
                        "skip": skip, "gain_s": gain,
                        "reason": "incident" if hit else "densitate", "leg_t": 0.0})
            return out

        rest = legs[leg_i + 1:]
        best = self.route(cur["b"], dst, density, avoid=avoid)
        if not best:
            return None
        now, new = priced(rest), priced(best["legs"])
        if now - new < max(min_gain, 0.15 * now):
            return None
        old_nodes = [l["b"] for l in rest]
        skip = [n for n in old_nodes if n not in best["path"] and n != dst]
        hit = [c for l in rest for c in edge_hits(l["a"], l["b"], avoid)] if avoid else []
        real_old = sum(self.edge_time(l["m"], l["zone"], density) for l in rest)
        gain = real_old - best["secs"]
        why = self._why(skip, hit, rest, density, best["path"], [cur["b"]] + old_nodes)
        out = {"path": [cur["a"]] + best["path"], "legs": [cur] + best["legs"], "secs": cur["secs"] + best["secs"],
               "meters": cur["m"] + best["meters"], "crowd_m": (cur["m"] if cur["zone"] else 0.0) + best["crowd_m"]}
        out.update({"why": why, "skip": skip, "gain_s": gain, "reason": "incident" if hit else "densitate",
                    "leg_t": min(leg_t, cur["secs"])})
        return out

    def _why(self, skip, hit, rest, density, new_path, old_path):
        """Motivul schimbării, pentru operator și echipă: ce ocolește și pe unde o ia acum."""
        added = [self.nodes[n][2] for n in new_path[1:-1] if n not in old_path][:2]
        via = f", pe la {', '.join(added)}" if added else ""
        if hit:
            return f"ocolește {hit[0].get('label') or 'incidentul'}{via}"
        worst = max((l for l in rest if l["zone"]), key=lambda l: density.get(l["zone"], 0), default=None)
        what = ZONES[worst["zone"]]["name"] if worst else ", ".join(self.nodes[n][2] for n in skip) or "aglomerația"
        dens = f" ({density.get(worst['zone'], 0):.1f} p/m²)" if worst else ""
        return f"ocolește {what}{dens}{via}"

    def export(self):
        return {
            "nodes": {k: {"x": v[0], "y": v[1], "name": v[2]} for k, v in self.nodes.items()},
            "edges": [{"a": a, "b": b, "zone": z} for a, b, z in EDGES],
            "zones": {k: {"name": z["name"], "type": z["type"], "poly": z["poly"],
                          "area": round(z["area"])} for k, z in ZONES.items()},
            "stages": STAGES,
        }
