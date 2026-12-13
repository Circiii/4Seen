// Pozițiile elementelor de pe harta oficială BP 2026 care lipseau din replică, în metri locali
// (origine lat 43.9643 / lon 28.6431, x = est, z = sud). Surse: research/bp3d/harti_bp2026.md (fracții bbox),
// bp2026_site.geojson (dronă + hartă georeferențiată) și zoom-ul „FOOD/FASHION/CAFE” al hărții oficiale,
// georeferențiat afin pe 6 repere (J, R, N, D, B, I; reziduuri 5–18 m).

/** conturul festivalului din replică (OSM, latura de sud dreaptă) – pentru gard și verificări */
export const VENUE = [[313, -107], [357, -89], [348, -68], [304, -86], [284, -37], [326, -20], [315, 9], [272, -6], [172, 227], [165, 241], [214, 259], [201, 290], [-355, 162], [-281, -2], [-172, -247], [-159, -278], [-154, -291], [35, -225], [23, -194], [257, -112], [275, -155], [302, -145], [324, -136]];

/** porțile (OSM): aici gardul are goluri */
export const GATES = [[-160, -274], [208, 274]];

/** alei (OSM promenade + culoarele dintre rândurile de standuri) – standurile se întorc cu fața spre cea mai apropiată */
export const AISLES = [
  [[23, -152], [35, -140], [58, -132], [118, -113]], [[58, -132], [103, -131], [107, -127], [118, -113]], [[107, -127], [181, -100]],
  [[199, -63], [249, -88]], [[268, -25], [230, -37], [208, -45]], [[239, 9], [238, 5], [235, -15], [230, -37]],
  [[156, 192], [161, 168], [180, 107], [194, 64]], [[32, -58], [4, -86], [-77, -171]], [[-50, 64], [-11, -44], [-6, -54]],
  [[28, -47], [21, -53], [10, -56], [0, -57]], [[4, -86], [-105, -127]], [[62, -143], [32, -153], [23, -152], [-51, -178]],
  [[180, 107], [132, 89], [-2, 41]], [[72, -172], [71, -169], [62, -143], [58, -132]],
  // culoarele din ovalul de mâncare și arcul de est (din desenul hărții)
  [[50, -40], [160, -31]], [[58, -82], [172, -66]], [[176, -62], [214, -18], [216, 30], [192, 72]],
  [[-120, -200], [-60, -170], [-20, -160]], [[-90, -104], [-20, -96]],
];

// ---------------- FOOD 1–48, CAFE/BAR 49–56, FASHION 1–26 (numele exact ca în legenda oficială) ----------------
export const FOOD_NAMES = ["", "AMERICAN ICE CREAM", "EAT HERE DONUTS", "FAMOUS WAFFLES", "PIZZA VIBE", "NIKOS GREEK TAVERNA", "BURGR FACTORY", "AUGUST RUMENIT", "SPLENDID CHICKEN",
  "CARTOFISSERIE", "LA MICI", "TREEVI & BAO HOUSE", "THE FOOD STORY", "SEA YOU NOODLES", "DOMINOS", "TRENTA PIZZA", "SHAORMERIA BANEASA",
  "PIZZA MAFIA", "BURGERINI", "DABO", "KFC", "TACO BELL", "CANNOLERIA", "MACARONI", "REINA", "BULEVARD DONER", "TEXAS BBQ", "MEAT INC", "PANADRINO",
  "VAFE OBRAZNICE", "PURE VIBE", "POKKA CHURROS", "BUZZ OVER", "RUBY", "KRANZ", "LOTTO", "DOOZ", "VITIUM BURGERS", "BOUTIQUE SWEET", "LA BALCI",
  "GALACTIC POPCORN", "JAPANOS", "GOLD BAKLAVA", "SOMBRERO", "IKARIA", "LE JAMBON", "TRANSALPINA", "KRUST", "PLESCAVITA",
  "5 TO GO", "PICK UP COFFEE", "TANZ", "KAF", "DAIANA DINES STORE", "BOOK ZONE + COFFEE", "DOMENIILE OSTROV", "ALTOS BAR"];

export const FASHION_NAMES = ["", "PORC", "BOGAS", "NEOVISTA", "MADE BY SOCIETY", "NORIEL", "YOUNG RICH WHITE", "ICE CONCEPT", "EAU DUBAI", "FLASH ART",
  "SECRET FASHION SOCIETY", "NIBIRU MERCH STORE", "MODISH", "LAINER", "FDA", "PARTY SHOP", "URBAN BRANDS", "MAWS SHOP", "WAVES", "GIRL CODE",
  "HAMZA", "KAMALION", "DAHLIA", "ART AREA", "SOUTHSIDE", "BARNER", "GRIM"];

/** poziții [x, z] din zoom-ul oficial (food + cafe, cheie = numărul din legendă) */
export const FOOD_POS = {
  1: [-35, -147], 2: [-27, -146], 3: [-19, -146], 4: [45, -165], 5: [57, -161], 6: [72, -156], 7: [102, -146], 8: [114, -142], 9: [129, -136],
  10: [144, -132], 11: [162, -126], 12: [177, -120], 13: [192, -115], 14: [40, -124], 15: [83, -115], 16: [100, -106], 17: [32, -86], 18: [112, -71],
  19: [122, -70], 20: [130, -59], 21: [149, -56], 22: [178, -57], 23: [184, -49], 24: [195, -43], 25: [192, -32], 26: [202, -26], 27: [205, -3],
  28: [210, 4], 29: [189, 6], 30: [198, 7], 31: [214, 13], 32: [193, 30], 33: [191, 37], 34: [201, 28], 35: [206, 41], 36: [193, 54], 37: [174, 51],
  38: [163, 52], 39: [162, 61], 40: [-42, -192], 41: [61, -46], 42: [62, -38], 43: [71, -40], 44: [110, -26], 45: [119, -22], 46: [126, -20],
  47: [133, -15], 48: [-150, -196],
  49: [98, -74], 50: [187, 14], 51: [146, -44], 52: [8, -134], 53: [162, -57], 54: [76, -103], 55: [77, -48], 56: [95, -65],
};
/** 5 TO GO apare de trei ori pe hartă */
export const CAFE_EXTRA = [[49, [49, -48]], [49, [170, -57]]];

export const FASHION_POS = {
  1: [53, -118], 2: [12, -90], 3: [170, -46], 4: [202, 61], 5: [248, 86], 6: [60, -55], 7: [68, -53], 8: [83, -49], 9: [88, -48], 10: [94, -46],
  11: [100, -44], 12: [104, -35], 13: [111, -40], 14: [112, -33], 15: [119, -37], 16: [125, -35], 17: [125, -29], 18: [141, -24], 19: [148, -23],
  20: [155, -42], 21: [133, -48], 22: [126, -50], 23: [119, -52], 24: [114, -58], 25: [107, -57], 26: [101, -53],
};

/** culori de brand pentru lanțurile cunoscute */
export const BRAND = {
  DOMINOS: ["#0b6a9e", "#ffffff"], KFC: ["#b5121b", "#ffffff"], "TACO BELL": ["#5d2a86", "#ffffff"], LOTTO: ["#f2c400", "#1a1a1a"],
  "5 TO GO": ["#ffd200", "#111111"], "PIZZA MAFIA": ["#121212", "#e8c35a"], "LA MICI": ["#7d2a1c", "#ffe2b0"], "AMERICAN ICE CREAM": ["#f7a8c8", "#3a1030"],
  "EAT HERE DONUTS": ["#ff7eb6", "#2a0b1c"], "POKKA CHURROS": ["#f39c12", "#1c1200"], "GALACTIC POPCORN": ["#3b1d6e", "#ffe866"],
  "PICK UP COFFEE": ["#2f1d14", "#f2d1a8"], "DOMENIILE OSTROV": ["#5a1e2e", "#f6e2c2"], "ALTOS BAR": ["#0e3b43", "#ffd27a"],
  "NIBIRU MERCH STORE": ["#d63b7a", "#ffffff"], PORC: ["#e85a9b", "#ffffff"], "BOOK ZONE + COFFEE": ["#284b63", "#ffffff"],
};

// ---------------- parteneri (legenda PARTNERS A–W) ----------------
// [literă, nume pe legendă, x, z, culoare, accent]
export const PARTNERS = [
  ["A", "LIDL", -52, -94, "#0050aa", "#ffe600"],
  ["D", "BT", -102, -112, "#123f8c", "#ffffff"],
  ["E", "EMAG", -73, -153, "#0a5fb4", "#ffffff"],
  ["E", "EMAG", -3, -66, "#0a5fb4", "#ffffff"],
  ["F", "ESSENCE", -104, -152, "#f2b6cf", "#2b2b2b"],
  ["G", "GLO HILO · JOIN THE CIRCLE", -45, 64, "#2a1f3d", "#ff8a1f"],
  ["H", "SPRITE", -73, -140, "#00843d", "#ffe03a"],
  ["I", "BUMP APP", -52, -136, "#a020c0", "#ffffff"],
  ["J", "HENKEL", -45, -120, "#d6001c", "#ffffff"],
  ["K", "TAKIS", -73, -120, "#4b1f78", "#ffd400"],
  ["L", "ASAP ROMANIA", -60, -108, "#141414", "#ffffff"],
  ["M", "BUMBU", -38, -108, "#1a1612", "#d9b36c"],
  ["N", "OPPO", -24, -103, "#0b8a4f", "#ffffff"],
  ["O", "VELO", -31, -134, "#0094d4", "#ffffff"],
  ["P", "HEAD & SHOULDERS + OLD SPICE", -17, -122, "#0a4aa0", "#ffffff"],
  ["Q", "JAGERMEISTER", 12, -28, "#0f3b2c", "#f39a1d"],
  ["R", "TUBORG", -2, -30, "#00843d", "#ffffff"],
  ["S", "HAMA", 9, -14, "#c4161c", "#ffffff"],
  ["T", "RED BULL", -52, -157, "#0b1f4f", "#e3173e"],
  ["T", "RED BULL", -3, 11, "#0b1f4f", "#e3173e"],
  ["T", "RED BULL", 232, 66, "#0b1f4f", "#e3173e"],
  ["U", "KENT", 112, 38, "#0b4ea2", "#ffffff"],
  ["V", "PROMOTORS", 178, -35, "#6c2bd9", "#ffffff"],
  ["W", "TACO BELL", 252, 41, "#5d2a86", "#ffffff"],
];

/** experiențele-stand K, L, M și sex shop-ul Love Beach */
export const XP_STANDS = [
  ["K", "INTERNET CAFE: ARYO GAMING", 197, 18, "#101828", "#39ff88"],
  ["L", "SOUNDWAVES TATTOO", 212, 34, "#1b1b1b", "#ff4fa3"],
  ["M", "AFRO BRAIDS by NAZRA", 133, -26, "#8a3b12", "#ffd9a8"],
  ["♥", "SEX SHOP by LOVE BEACH", 172, 63, "#e0207a", "#ffffff"],
];

// ---------------- facilități (legenda FACILITIES + harta Nibiru 2026 pentru lockere) ----------------
export const FAC = {
  topup: [[-92, -252, 4], [205, -93, 4], [-6, 22, 2], [192, 140, 4], [252, 20, 1]],
  info: [[256, 26]],
  sgr: [[296, -2], [308, 2]],
  atm: [[-66, -198], [182, 166]],
  mai: [[-110, -224], [176, 204]],
  medical: [[178, 182], [262, -76]],
  caravan: [[198, 132]],
  lockers: [[-156, -254, 25], [182, 262, 110]],
  water: [[-150, -214], [-60, -176], [40, -96], [150, -82], [222, -24], [60, 70], [-120, 20], [160, 120]],
  charging: [[-120, -228], [20, -150], [120, -88], [214, 52], [-30, 40]],
  checkin: { x: -270, z: -334, n: 5, facing: 115 },
};

// ---------------- structuri mari ----------------
export const BIG = {
  arch: { x: -81, z: -222, facing: 289 },
  starFlyer: { x: -52, z: -210 },
  pendulum: { x: -62, z: -244, facing: 200 },
  coke: { x: -140, z: -132 },
  lattice: { x: -188, z: -252 },
  feathers: { x: -112, z: -100 },
  globe: { x: -112, z: -234 },
  letters: { x: -140, z: -236, facing: 300 },
  controlNW: [[-128, -262, 115], [-110, -248, 115]],
  controlSE: [[176, 252, 290], [160, 236, 300]],
  fastLane: [[-142, -268, 115], [190, 262, 290]],
  domeSE: { x: 140, z: 214, r: 6.5 },
  foh: { x: -147, z: 6, facing: 200 },
  backstage: { x: -196, z: 148, facing: 20 },
  uvip: { x: -38, z: 106, facing: 110 },
  vip: { x: 64, z: 133, facing: 290 },
  arenaSand: [[-36, 54], [83, 84], [64, 160], [-55, 130]],
  arenaSwirl: { x: 12, z: 102 },
  essencePlaza: { x: 248, z: -30, r: 34 },
};

/** nodurile aleilor din replică: totemuri de orientare */
export const TOTEMS = [[-118, -200], [-102, -107], [-130, 12], [-40, -246], [60, -176], [180, -132], [38, -49], [130, -58], [226, -56], [56, 40], [22, 134], [82, 226], [236, 160], [258, 44], [100, 120]];

/** repere pentru numele de pe totem */
export const LANDMARKS = [
  ["BEACH, PLEASE! STAGE", -172, 77], ["ESSENCE STAGE", 288, -57], ["NIBIRU ARENA", 0, 163], ["THE FOOL", 139, 82], ["FOOD COURT", 120, -45],
  ["AMUSEMENT PARK", -20, -205], ["HYPE PLAY", 120, 158], ["FERRIS WHEEL", -89, -131], ["SPACE THEATRE", 143, 15], ["LIDL TOWER", -3, -5],
  ["VIP ZONE", -210, -48], ["ENTRANCE", -150, -262], ["ENTRANCE", 200, 262],
];

/** pânze de umbră peste promenadă (centru x, z, azimutul aleii) */
export const SAILS = [
  [-20, -168, 110], [5, -160, 110], [30, -150, 110], [80, -134, 108], [150, -110, 110], [175, -100, 110],
  [188, -78, 140], [222, -40, 160], [232, 0, 175], [224, 40, 195], [205, 92, 200], [186, 120, 200],
  [70, -40, 95], [100, -42, 95], [130, -38, 95], [-8, -44, 200], [-18, -10, 200], [-28, 30, 200],
];

/** grupuri de mese de picnic: [x, z, n] */
export const TABLES = [[150, -84, 8], [40, -148, 6], [182, 30, 6], [-20, -178, 6], [86, -30, 6], [212, -60, 5], [150, 40, 6], [-8, -150, 5]];

/** rezervat (alte obiecte din replică, la pozițiile corectate) – nu punem standuri peste ele */
export const RESERVED = [
  [-89, -131, 12], [-140, -132, 10], [-3, -5, 6], [12, -110, 16], [41, -99, 14], [143, 15, 20], [288, -57, 22], [139, 82, 14],
  [99, -58, 7], [16, -172, 8], [-65, -79, 8], [-160, -123, 12], [60, 11, 10], [94, 21, 10], [-192, -143, 22], [-169, -155, 8],
  [-52, -210, 7], [-62, -244, 8], [-81, -222, 6], [306, -16, 20], [-112, -100, 5],
];
