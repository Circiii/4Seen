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

    def route(self, src, dst, density, aware=True):
        """Dijkstra. aware=False → cel mai scurt drum ca distanță (cum ar alege un om pe hartă)."""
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
                w = self.edge_time(d, z, density) if aware else d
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

    def export(self):
        return {
            "nodes": {k: {"x": v[0], "y": v[1], "name": v[2]} for k, v in self.nodes.items()},
            "edges": [{"a": a, "b": b, "zone": z} for a, b, z in EDGES],
            "zones": {k: {"name": z["name"], "type": z["type"], "poly": z["poly"],
                          "area": round(z["area"])} for k, z in ZONES.items()},
            "stages": STAGES,
        }
