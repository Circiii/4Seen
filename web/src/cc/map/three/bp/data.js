// Beach, Please! 2026: amplasarea (portată din replica bp3d/src/layout.js + extrasul din site/geo.json).
// Metri locali, origine lat 43.9643 / lon 28.6431, x = est, z = sud. Fața scenelor în grade de busolă.
export const GEO_VENUE = [[312.9,-107.3],[356.6,-89.5],[347.6,-68.1],[304,-85.6],[283.5,-36.6],[326.4,-20.2],[314.7,9.2],[271.5,-6.1],[171.8,226.5],[165.2,240.7],[214.3,259.1],[201.1,290.3],[138.3,265.6],[145.8,247.4],[126.5,238.5],[137.7,210.6],[70.5,187],[112.1,85.8],[83,75.3],[78.7,87.5],[65.7,82.9],[29,171.6],[-15.5,155.9],[-59.5,268.1],[-114.7,247.9],[-70.8,136.4],[-90,129.5],[-136.5,239.7],[-158.1,232.6],[-111.3,121.9],[-131.7,114.6],[-176.5,225.5],[-215.8,209.8],[-171.5,100.3],[-251.5,71.4],[-263.1,98.9],[-281.3,91.8],[-317.9,176.3],[-355.2,161.7],[-281.2,-2.4],[-171.9,-247.5],[-158.7,-277.9],[-153.7,-290.6],[34.6,-224.8],[23.3,-193.7],[256.7,-112],[274.7,-155.5],[302.1,-144.8],[323.8,-136.2]];
export const GEO_CAMPING = [[-61.1,-497.2],[-83.4,-438.8],[425.6,-263],[448,-318.7]];
export const GEO_VENUE_PARKING = [[-656.7,-668],[-532.6,-1011.6],[-321.7,-936.5],[-445.8,-592.9]];

// conturul festivalului: gardul din OSM, cu latura de sud dreaptă ca pe harta oficială 2026
export const VENUE = (() => {
  const P = GEO_VENUE;
  const i0 = P.findIndex(p => Math.abs(p[0] - 201.1) < 1 && Math.abs(p[1] - 290.3) < 1);
  const i1 = P.findIndex(p => Math.abs(p[0] + 354.6) < 2 && Math.abs(p[1] - 162) < 2);
  return i0 > 0 && i1 > i0 ? [...P.slice(0, i0 + 1), ...P.slice(i1)] : P;
})();

export const NODES = {
  eNW: [-142, -270], a1: [-118, -200], r1: [-102, -107], r2: [-130, 12], aA: [-150, 62], n1: [-40, -246], n2: [60, -176],
  n3: [180, -132], n4: [252, -104], r3: [38, -49], c1: [130, -58], c2: [226, -56], r4: [56, 40], m1: [-58, 112], s1: [22, 134],
  s2: [82, 226], eSE: [204, 262], e1: [236, 160], e2: [258, 44], e3: [270, -36], w1: [-200, -60], h1: [100, 120],
};
export const EDGES = [["eNW", "a1"], ["a1", "r1"], ["r1", "r2"], ["r2", "aA"], ["eNW", "n1"], ["n1", "n2"], ["n2", "n3"], ["n3", "n4"], ["r1", "r3"],
  ["r3", "c1"], ["c1", "c2"], ["c2", "e3"], ["e3", "n4"], ["r3", "r4"], ["r4", "s1"], ["s1", "m1"], ["m1", "r2"], ["s1", "h1"], ["h1", "s2"],
  ["s2", "eSE"], ["eSE", "e1"], ["e1", "e2"], ["e2", "e3"], ["n2", "r3"], ["a1", "n1"], ["r1", "w1"], ["w1", "r2"], ["r4", "h1"], ["h1", "e2"], ["c1", "r4"]];

export const STAGES = [
  { id: "bp", name: "Beach, Please! Stage", kind: "main", x: -184, z: 112, facing: 22, w: 46, h: 26, d: 24, seed: 0,
    pal: ["#3dff57", "#e23cff", "#8ff6ff"], title: "BEACH, PLEASE!" },
  { id: "essence", name: "Essence Stage", kind: "second", x: 296, z: -84, facing: 231, w: 34, h: 17, d: 16, seed: 1,
    pal: ["#2ad8ff", "#ffffff", "#5b6bff"], logo: "ESSENCE", logoSub: "STAGE" },
  { id: "arena", name: "Nibiru Arena", kind: "second", x: 2, z: 200, facing: 20, w: 38, h: 18, d: 17, seed: 2,
    pal: ["#ff3dbb", "#ffb02e", "#ffe7a3"], logo: "NIBIRU", logoSub: "ARENA" },
  { id: "fool", name: "The Fool Stand-up Comedy", kind: "small", x: 150, z: 88, facing: 329, w: 12, h: 6, d: 8, seed: 3,
    pal: ["#ffd23d", "#ff5a3d", "#ffffff"], logo: "THE FOOL" },
];

export const SPOTS = [
  { id: "eclipse", name: "Eclipse Music Spot", x: 127, z: -87 },
  { id: "mitroi", name: "Domeniile Mitroi", x: 32, z: -172 },
  { id: "bus", name: "The Bus", x: -56, z: -63 },
];

export const EXPERIENCES = [
  { id: "hype", x: 140, z: 182, kind: "hype" },
  { id: "park", x: -6, z: -206, kind: "park" },
  { id: "dinner", x: -120, z: -137, kind: "dinner" },
  { id: "wheel", x: -34, z: -218, kind: "wheel" },
  { id: "theatre", x: 148, z: 20, kind: "theatre" },
  { id: "lidl", x: 16, z: 19, kind: "tower" },
  { id: "roller", x: -163, z: -90, kind: "rink" },
  { id: "basket", x: 26, z: -102, kind: "court" },
  { id: "padel", x: 56, z: -94, kind: "court" },
];

export const FACILITIES = {
  entrances: [
    { id: "nw", x: -142, z: -276, facing: 315 },
    { id: "se", x: 206, z: 270, facing: 150 },
  ],
  vip: { poly: [[-246, -86], [-214, -92], [-200, 62], [-232, 66]] },
  hospital: { x: -194, z: -122 },
  lidl: { x: 306, z: -16 },
  domes: [[60, 11], [94, 21]],
  bars: [[-36, -200], [6, -188], [40, -186], [240, -104], [262, -40], [30, -30], [18, 70], [40, 118], [92, 112], [86, 160], [254, 60], [-214, -20], [-214, 10], [-120, 60], [-60, 120], [200, 230]],
  toilets: [[-167, -200, 300], [210, -119, 330], [-245, -30, 10], [83, 143, 20], [-40, 153, 20], [240, 150, 300]],
  food: [
    { x: 110, z: -150, facing: 200, n: 9 }, { x: 196, z: -126, facing: 200, n: 8 },
    { x: 90, z: -64, facing: 20, n: 7 }, { x: 150, z: -40, facing: 20, n: 6 },
    { x: 214, z: 8, facing: 290, n: 6 }, { x: 222, z: 64, facing: 290, n: 5 },
  ],
  zip: [[[16, 19], [-28, -72]], [[236, -113], [277, 21]]],
};

export const AREAS = {
  camping2: [[-70, -425], [420, -262], [395, -190], [30, -300]],
  busStop: { x: -262, z: -338 },
  heliport: { x: -330, z: -380 },
};
