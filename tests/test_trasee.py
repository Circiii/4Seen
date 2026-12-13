"""Teste pentru trasee: evacuarea pe zone și rutele echipelor (python -m unittest discover -s tests)."""
import unittest

import evacuare as ev
from sitegraph import NODES, ZONES, SiteGraph

# o seară obișnuită, densități în p/m²
DENS = {"foh": 3.0, "main": 2.0, "s2": 2.5, "barw": 1.4, "bare": 1.4, "food": 0.9, "entr": 0.6,
        "toilw": 1.0, "toile": 1.0, "camp": 0.1}


def circle_at(node, r=30.0):
    x, y, _ = NODES[node]
    return {"x": x, "y": y, "r": r}


class FruinLos(unittest.TestCase):
    def test_walkway_levels(self):
        self.assertEqual(ev.fruin_los(0.2), "A")
        self.assertEqual(ev.fruin_los(0.4), "B")
        self.assertEqual(ev.fruin_los(0.6), "C")
        self.assertEqual(ev.fruin_los(1.0), "D")
        self.assertEqual(ev.fruin_los(1.5), "E")
        self.assertEqual(ev.fruin_los(3.0), "F")


class Plan(unittest.TestCase):
    def setUp(self):
        self.plan = ev.plan_evacuation(DENS)

    def test_exit_capacity_is_green_guide_flow_times_width(self):
        for e in self.plan["exits"].values():
            self.assertEqual(e["ppm"], 82 * e["width"])

    def test_every_zone_has_an_exit_and_its_path_ends_there(self):
        self.assertEqual(set(self.plan["zones"]), set(ZONES))
        for z in self.plan["zones"].values():
            self.assertIn(z["exit"], ev.EXITS)
            self.assertEqual(z["path"][-1], z["exit"])

    def test_people_is_density_times_area(self):
        z = self.plan["zones"]["main"]
        self.assertEqual(z["people"], round(DENS["main"] * ZONES["main"]["area"]))

    def test_clearance_is_walk_plus_queue(self):
        for z in self.plan["zones"].values():
            self.assertAlmostEqual(z["clearance_s"], z["walk_s"] + z["queue_s"], delta=1)
            for s in z["splits"]:
                self.assertLessEqual(s["clearance_s"], z["clearance_s"])

    def test_exit_load_is_people_sent_there(self):
        for eid, e in self.plan["exits"].items():
            sent = sum(s["people"] for z in self.plan["zones"].values() for s in z["splits"] if s["exit"] == eid)
            self.assertEqual(e["people"], sent)

    def test_splits_cover_the_whole_zone(self):
        for z in self.plan["zones"].values():
            self.assertEqual(sum(s["people"] for s in z["splits"]), z["people"])
            self.assertLessEqual(len(z["splits"]), 2)
            self.assertEqual(z["splits"][0]["exit"], z["exit"])  # ieșirea principală = cea mai mare parte

    def test_big_crowd_is_split_over_two_exits(self):
        packed = DENS | {"main": 4.0, "foh": 4.0}
        z = ev.plan_evacuation(packed)["zones"]["main"]
        self.assertEqual(len(z["splits"]), 2)
        self.assertIn(" sau ", z["led"])

    def test_plan_is_fast_enough_for_the_live_loop(self):
        import time
        t0 = time.perf_counter()
        ev.plan_evacuation(DENS | {"main": 4.0}, [circle_at("FC")])
        self.assertLess(time.perf_counter() - t0, 0.1)

    def test_queue_at_least_people_through_exit_over_capacity(self):
        for z in self.plan["zones"].values():
            for s in z["splits"]:
                e = self.plan["exits"][s["exit"]]
                self.assertGreaterEqual(s["queue_s"] + 1, e["people"] / e["ppm"] * 60)

    def test_total_is_slowest_zone(self):
        worst = max(z["clearance_s"] for z in self.plan["zones"].values())
        self.assertAlmostEqual(self.plan["total_s"], worst, delta=1)

    def test_public_never_routed_through_pit_or_backstage(self):
        for z in self.plan["zones"].values():
            self.assertFalse(set(z["path"]) & ev.NO_PUBLIC)

    def test_sharing_exits_beats_everyone_to_nearest(self):
        heavy = {k: max(v, 3.0) for k, v in DENS.items()}
        shared = ev.plan_evacuation(heavy)
        nearest = ev.plan_evacuation(heavy, share=False)
        self.assertLess(shared["total_s"], nearest["total_s"])
        self.assertGreaterEqual(len({z["exit"] for z in shared["zones"].values()}), 3)

    def test_bottleneck_is_the_busiest_element(self):
        b = self.plan["bottleneck"]
        self.assertIn("name", b)
        self.assertGreater(b["min"], 0)

    def test_led_names_the_exit(self):
        z = self.plan["zones"]["s2"]
        self.assertIn(ev.EXITS[z["exit"]]["name"], z["led"])


class Dangers(unittest.TestCase):
    def setUp(self):
        self.danger = circle_at("FC") | {"label": "conflict în Food court"}
        self.plan = ev.plan_evacuation(DENS, [self.danger])

    def test_other_zones_route_around_the_incident(self):
        for zid, z in self.plan["zones"].items():
            if zid != "food":
                self.assertNotIn("FC", z["path"], zid)

    def test_zone_inside_the_danger_still_gets_out(self):
        z = self.plan["zones"]["food"]
        self.assertTrue(z["in_danger"])
        self.assertIn(z["exit"], ev.EXITS)
        self.assertIn("îndepărtați-vă", z["led"])

    def test_led_says_what_to_avoid(self):
        self.assertIn("evitați", self.plan["zones"]["main"]["led"])

    def test_plan_keeps_the_no_incident_baseline(self):
        base = ev.plan_evacuation(DENS)
        self.assertAlmostEqual(self.plan["baseline_s"], base["total_s"], delta=1)

    def test_closed_edges_are_reported(self):
        closed = {tuple(sorted(e)) for e in self.plan["closed"]}
        self.assertIn(("FC", "PE"), closed)

    def test_danger_label_names_the_event_and_place(self):
        d = ev.danger_of({"id": "B2", "type": "CONFLICT", "x": 1.0, "y": 2.0, "zone_name": "Food court"})
        self.assertEqual(d["label"], "conflictul din Food court")

    def test_danger_from_incident_uses_its_position(self):
        inc = {"id": "A1", "type": "CONFLICT", "x": 335.0, "y": 278.0, "zone": "food", "zone_name": "Food court"}
        d = ev.danger_of(inc)
        self.assertEqual((d["x"], d["y"], d["r"]), (335.0, 278.0, ev.DANGER_R))
        self.assertEqual(d["id"], "A1")


class TeamRoutes(unittest.TestCase):
    def setUp(self):
        self.g = SiteGraph()

    def test_route_avoids_area_of_another_incident(self):
        r = self.g.route("PE", "MC", DENS, avoid=[circle_at("FC")])
        self.assertNotIn("FC", r["path"])

    def test_route_unchanged_without_avoid(self):
        self.assertEqual(self.g.route("PE", "MC", DENS)["path"], ["PE", "FC", "MC"])

    def test_secs_is_walking_time_not_the_penalty(self):
        r = self.g.route("FC", "MC", DENS, avoid=[circle_at("MC")])
        self.assertAlmostEqual(r["secs"], sum(leg["secs"] for leg in r["legs"]), places=6)
        plain = self.g.route("FC", "MC", DENS)
        if r["path"] == plain["path"]:
            self.assertAlmostEqual(r["secs"], plain["secs"], places=6)


class Replan(unittest.TestCase):
    def setUp(self):
        self.g = SiteGraph()
        self.r = self.g.route("PE", "FOH", DENS)  # PE → FC → MC → FOH

    def test_new_incident_on_the_way_gives_new_route(self):
        new = self.g.replan(self.r, 0, 1.0, "FOH", DENS, avoid=[circle_at("MC")])
        self.assertIsNotNone(new)
        self.assertNotIn("MC", new["path"])
        self.assertEqual(new["legs"][0], self.r["legs"][0])  # segmentul început se termină
        self.assertEqual(new["path"][-1], "FOH")
        self.assertIn("MC", new["skip"])
        self.assertTrue(new["why"].startswith("ocolește incidentul, pe la "), new["why"])

    def test_team_not_yet_moving_can_change_its_first_leg(self):
        new = self.g.replan(self.r, 0, 0.0, "FOH", DENS, avoid=[circle_at("FC")], committed=False)
        self.assertIsNotNone(new)
        self.assertEqual(new["path"][0], "PE")
        self.assertNotIn("FC", new["path"])

    def test_nothing_changed_keeps_route(self):
        self.assertIsNone(self.g.replan(self.r, 0, 1.0, "FOH", DENS))

    def test_crowd_surge_on_the_way_gives_new_route(self):
        packed = DENS | {"main": 5.2}
        new = self.g.replan(self.r, 0, 1.0, "FOH", packed)
        self.assertIsNotNone(new)
        self.assertNotIn("MC", new["path"])


if __name__ == "__main__":
    unittest.main()
