// Root & Branch — every tuning number and colour in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to
// the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** One round: 180 seconds, 5 leaves, win by growing any branch to depth 3. */
export const ROUND = {
  seconds: 180,
  leaves: 5,
  winDepth: 3,
  /** Points for growing a word: 40 x the new word's depth. */
  pointsPerDepth: 40,
  /** Bonus for reaching depth 3 and completing the tree. */
  winBonus: 150,
  /** A fresh rack of tiles: free, at most 3 times a round. */
  refreshMax: 3,
  /** Tiles in the rack. */
  rackSize: 12,
};

export const TREE = {
  /** Y of each depth row (root, depth 1, depth 2, depth 3). */
  rowY: [132, 244, 356, 468],
  nodeHeight: 54,
  /** Horizontal margin of the tree area. */
  marginX: 70,
};

export const RACK = { y: 544, tileWidth: 92, tileHeight: 64, gap: 8 };

export const PALETTE = {
  backdrop: '#efe7d3',
  paper: '#f7f2e3',
  panel: '#fffdf4',
  ink: '#2b2620',
  muted: '#7a7264',
  branch: '#8a6d4b',
  leaf: '#3e7d4e',
  leafLight: '#6aa874',
  leafDark: '#2c5a37',
  gold: '#c9a227',
  goldLight: '#f0d060',
  tilePrefix: '#e3efe2',
  tileSuffix: '#f6ead0',
  tileBorder: '#b9ac93',
  bad: '#b3402e',
  good: '#2c7a3d',
  button: '#2c5a37',
  buttonText: '#f7f2e3',
  headerGreen: '#24492e',
  trunk: '#7a5c3e',
  canopy1: '#a8c8a0',
  canopy2: '#bcd8b0',
  canopy3: '#93bd8f',
  rackBand: '#d3bd8a',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'root-and-branch.best';
