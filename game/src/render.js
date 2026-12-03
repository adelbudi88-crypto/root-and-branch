// Drawing only: the world's state and the current screen in, pixels out. The
// 1280x720 playfield is scaled to fit the window and centred, the margin
// filled with the backdrop colour. Warm paper, ink and leaf green, packed
// full: a dark header band, a big illustrated tree behind the word tree, a
// tan rack band and a dark footer band, so the frame reads at a glance even
// shrunk to a contact sheet.
import { FIELD, FONT, PALETTE, RACK, ROUND, TREE } from './config.js';
import { LIBRARY_ROOTS, buttonRects, familyWordCount, librarySamples, rootMeaning, tileRect } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';
export const SCREEN_LIBRARY = 'library';

const TILE_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'Q', 'W'];

const NODE_FILL = [PALETTE.leafDark, PALETTE.leaf, PALETTE.leafLight, PALETTE.gold];
const NODE_TEXT = [PALETTE.paper, PALETTE.paper, PALETTE.ink, PALETTE.ink];

/** Canopy blobs behind the word tree: fixed positions, so every frame matches. */
const CANOPY = [
  [150, 150, 120, 70, 0], [330, 120, 130, 80, 1], [540, 150, 120, 70, 2],
  [760, 120, 130, 80, 0], [980, 150, 120, 70, 1], [1150, 160, 100, 70, 2],
  [90, 300, 110, 80, 1], [280, 330, 120, 80, 2], [500, 300, 130, 90, 0],
  [720, 330, 120, 80, 1], [940, 300, 130, 90, 2], [1140, 320, 100, 80, 0],
  [180, 460, 120, 70, 2], [420, 480, 130, 70, 0], [680, 460, 120, 70, 1],
  [920, 480, 130, 70, 2], [1120, 460, 100, 70, 0],
];

function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.x = (width - FIELD.width * view.scale) / 2;
    view.y = (height - FIELD.height * view.scale) / 2;
  }

  const fonts = new Map();
  function text(value, x, y, size, color, align, weight) {
    const key = `${weight || ''}${size}`;
    if (!fonts.has(key)) fonts.set(key, `${weight ? `${weight} ` : ''}${size}px ${FONT}`);
    context.font = fonts.get(key);
    context.fillStyle = color;
    context.textAlign = align;
    context.textBaseline = 'alphabetic';
    context.fillText(value, x, y);
  }

  function leafShape(x, y, size, color) {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x, y - size);
    context.quadraticCurveTo(x + size, y - size * 0.4, x, y + size);
    context.quadraticCurveTo(x - size, y - size * 0.4, x, y - size);
    context.fill();
  }

  /** The illustrated tree behind the word tree: trunk, branches and canopy. */
  function drawTreeBackdrop() {
    // Trunk: a wide tapered shape from the rack band up to the root node.
    context.fillStyle = PALETTE.trunk;
    context.beginPath();
    context.moveTo(596, 516);
    context.lineTo(684, 516);
    context.lineTo(664, 190);
    context.lineTo(616, 190);
    context.closePath();
    context.fill();
    // Canopy blobs in three light sages, over the trunk.
    const canopyColors = [PALETTE.canopy1, PALETTE.canopy2, PALETTE.canopy3];
    for (const [x, y, rx, ry, color] of CANOPY) {
      context.fillStyle = canopyColors[color];
      context.beginPath();
      context.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawBranches(state) {
    const byId = new Map(state.nodes.map((n) => [n.id, n]));
    context.strokeStyle = PALETTE.branch;
    context.lineWidth = 3;
    for (const node of state.nodes) {
      if (node.depth === 0) continue;
      const parent = byId.get(node.parentId);
      if (!parent) continue;
      const px = parent.x + parent.width / 2;
      const py = parent.y + parent.height;
      const cx = node.x + node.width / 2;
      const cy = node.y;
      const midY = (py + cy) / 2;
      context.beginPath();
      context.moveTo(px, py);
      context.quadraticCurveTo(px, midY, cx, cy);
      context.stroke();
    }
  }

  function drawNodes(state, screen) {
    for (const node of state.nodes) {
      const fontSize = node.depth === 0 ? 34 : 26;
      context.fillStyle = NODE_FILL[node.depth];
      context.strokeStyle = PALETTE.ink;
      context.lineWidth = 3;
      roundRect(context, node.x, node.y, node.width, node.height, 12);
      context.fill();
      context.stroke();
      text(node.word, node.x + node.width / 2, node.y + node.height / 2 + fontSize * 0.36, fontSize, NODE_TEXT[node.depth], 'center', 'bold');
      if (node.depth === 0) {
        // The root's meaning on its own paper pill, so no branch crosses it.
        const pill = `— ${state.meaning} —`;
        context.font = `italic 15px ${FONT}`;
        const pillWidth = context.measureText(pill).width + 24;
        const pillX = node.x + node.width / 2 - pillWidth / 2;
        const pillY = node.y + node.height + 8;
        context.fillStyle = PALETTE.paper;
        roundRect(context, pillX, pillY, pillWidth, 24, 12);
        context.fill();
        text(pill, node.x + node.width / 2, pillY + 17, 15, PALETTE.muted, 'center', 'italic');
      }
      if (screen === SCREEN_PLAY && node.id === state.cursorId) {
        context.save();
        context.strokeStyle = PALETTE.gold;
        context.lineWidth = 3;
        context.setLineDash([7, 5]);
        roundRect(context, node.x - 5, node.y - 5, node.width + 10, node.height + 10, 15);
        context.stroke();
        context.restore();
      }
    }
    // Row labels down the left edge: ROOT, then the depth of each row.
    const labels = ['ROOT', '1', '2', '3 ★'];
    for (let depth = 0; depth < TREE.rowY.length; depth += 1) {
      text(labels[depth], 26, TREE.rowY[depth] + 5, 13, PALETTE.ink, 'left', 'bold');
    }
  }

  function drawHud(state, best) {
    const chips = [
      { label: 'SCORE', value: String(state.score) },
      { label: 'DEPTH', value: `${state.maxDepth} / ${ROUND.winDepth}` },
      { label: 'LEAVES', value: null },
      { label: 'TIME', value: formatTime(state.timeLeft) },
      { label: 'BEST', value: String(Math.max(best, state.score)) },
    ];
    const chipWidth = 228;
    const gap = 12;
    const x0 = 44;
    for (let i = 0; i < chips.length; i += 1) {
      const x = x0 + i * (chipWidth + gap);
      context.fillStyle = PALETTE.panel;
      context.strokeStyle = PALETTE.tileBorder;
      context.lineWidth = 1;
      roundRect(context, x, 10, chipWidth, 46, 10);
      context.fill();
      context.stroke();
      text(chips[i].label, x + 16, 28, 12, PALETTE.muted, 'left', 'bold');
      if (chips[i].value !== null) {
        const urgent = chips[i].label === 'TIME' && state.timeLeft <= 30;
        text(chips[i].value, x + 16, 50, 24, urgent ? PALETTE.bad : PALETTE.ink, 'left', 'bold');
      } else {
        for (let leaf = 0; leaf < ROUND.leaves; leaf += 1) {
          leafShape(x + 28 + leaf * 26, 40, 9, leaf < state.leaves ? PALETTE.leaf : '#d8cfb8');
        }
      }
    }
  }

  function drawTitleHeader() {
    text('ROOT & BRANCH', FIELD.width / 2, 46, 44, PALETTE.paper, 'center', 'bold');
    text('Grow a word tree — attach a prefix or a suffix, and the branch grows.', FIELD.width / 2, 68, 17, '#d8e4d2', 'center');
  }

  function drawRack(state, screen) {
    text('YOUR TILES — click one, then click a word on the tree', 44, 534, 14, PALETTE.ink, 'left', 'bold');
    text('40 pts × depth  ·  reach depth 3 to win', FIELD.width - 44, 534, 14, PALETTE.ink, 'right');
    for (let i = 0; i < state.rack.length; i += 1) {
      const tile = state.rack[i];
      const rect = tileRect(i);
      const selected = state.selectedTile === i;
      const y = selected ? rect.y - 6 : rect.y;
      context.fillStyle = tile.type === 'p' ? PALETTE.tilePrefix : PALETTE.tileSuffix;
      context.strokeStyle = selected ? PALETTE.gold : PALETTE.tileBorder;
      context.lineWidth = selected ? 3 : 1.5;
      roundRect(context, rect.x, y, rect.width, rect.height, 10);
      context.fill();
      context.stroke();
      const shown = tile.type === 'p' ? `${tile.affix}-` : `-${tile.affix}`;
      // Long affixes shrink to fit the tile instead of spilling over it.
      const size = Math.min(26, Math.floor((rect.width - 16) / (shown.length * 0.62)));
      text(shown, rect.x + rect.width / 2, y + 36, size, PALETTE.ink, 'center', 'bold');
      text(tile.type === 'p' ? 'PREFIX' : 'SUFFIX', rect.x + rect.width / 2, y + 54, 10, PALETTE.muted, 'center', 'bold');
      text(TILE_KEYS[i], rect.x + 8, y + 14, 11, PALETTE.muted, 'left');
    }
    if (screen === SCREEN_TITLE) {
      text('The tree above grew from STRUCT — all the way to RECONSTRUCTION at depth 3.', FIELD.width / 2, 636, 16, PALETTE.ink, 'center');
    }
  }

  function drawFooter(state, screen) {
    const buttons = buttonRects(screen, state);
    for (const button of buttons) {
      const disabled = button.id === 'refresh' && state.refreshesLeft <= 0;
      context.fillStyle = disabled ? '#6a7a5e' : PALETTE.gold;
      roundRect(context, button.x, button.y, button.width, button.height, 9);
      context.fill();
      text(button.label, button.x + button.width / 2, button.y + 28, 15, disabled ? '#d8e4d2' : PALETTE.ink, 'center', 'bold');
    }
    if (state.feedback.text) {
      const color = state.feedback.kind === 'good' ? '#8fd79a' : state.feedback.kind === 'bad' ? '#ff9a8a' : PALETTE.paper;
      text(state.feedback.text, 44, 676, 20, color, 'left', 'bold');
    }
    if (screen === SCREEN_TITLE) {
      text('SPACE or click to play  ·  L for the library  ·  R for fresh tiles  ·  P to pause', 44, 676, 18, PALETTE.paper, 'left');
      text('58 roots · 592 words · one twist: the tree, not the chain', 44, 700, 15, '#d8e4d2', 'left');
    }
    if (screen === SCREEN_PLAY) {
      text('Keys 1–0, Q, W pick a tile · arrows move · ENTER attaches · R fresh tiles', 44, 700, 14, '#d8e4d2', 'left');
    }
  }

  function drawLibrary() {
    text('ROOT LIBRARY', FIELD.width / 2, 52, 44, PALETTE.ink, 'center', 'bold');
    text('58 roots · 592 words — every root grows a family. Gold cards reach depth 3.', FIELD.width / 2, 82, 18, PALETTE.muted, 'center');
    const cardW = 384;
    const cardH = 112;
    const gap = 12;
    const x0 = (FIELD.width - (3 * cardW + 2 * gap)) / 2;
    const y0 = 100;
    for (let i = 0; i < LIBRARY_ROOTS.length; i += 1) {
      const root = LIBRARY_ROOTS[i];
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = x0 + col * (cardW + gap);
      const y = y0 + row * (cardH + gap);
      const deep = i < 9; // the first 9 cards are the depth-3 roots
      context.fillStyle = PALETTE.panel;
      context.strokeStyle = deep ? PALETTE.gold : PALETTE.tileBorder;
      context.lineWidth = deep ? 2.5 : 1.5;
      roundRect(context, x, y, cardW, cardH, 12);
      context.fill();
      context.stroke();
      text(root, x + 18, y + 40, 30, PALETTE.leafDark, 'left', 'bold');
      text(`— ${rootMeaning(root)}`, x + 18 + 30 * 0.62 * root.length + 24, y + 38, 15, PALETTE.muted, 'left', 'italic');
      text(librarySamples(root).join('  ·  '), x + 18, y + 74, 18, PALETTE.ink, 'left');
      if (deep) {
        context.fillStyle = PALETTE.gold;
        roundRect(context, x + cardW - 108, y + 12, 92, 26, 8);
        context.fill();
        text('DEPTH 3', x + cardW - 62, y + 30, 13, PALETTE.ink, 'center', 'bold');
      }
      text(`${familyWordCount(root)} words in this family`, x + 18, y + 100, 12, PALETTE.muted, 'left');
    }
    text('In a round you get one root — grow it to depth 3 to win.', FIELD.width / 2, 622, 16, PALETTE.muted, 'center');
  }

  function drawOver(state, best) {
    context.fillStyle = 'rgba(43, 38, 32, 0.45)';
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    const panelW = 780;
    const panelH = 470;
    const x = (FIELD.width - panelW) / 2;
    const y = (FIELD.height - panelH) / 2;
    context.fillStyle = PALETTE.panel;
    context.strokeStyle = PALETTE.ink;
    context.lineWidth = 2;
    roundRect(context, x, y, panelW, panelH, 16);
    context.fill();
    context.stroke();
    const won = state.won;
    text(state.overReason, FIELD.width / 2, y + 66, 44, won ? PALETTE.gold : PALETTE.bad, 'center', 'bold');
    text(`Root: ${state.root} — ${state.meaning}`, FIELD.width / 2, y + 102, 20, PALETTE.muted, 'center');
    const rows = [
      ['SCORE', String(state.score)],
      ['BEST', String(Math.max(best, state.score))],
      ['WORDS GROWN', String(state.wordsGrown)],
      ['DEPTH REACHED', `${state.maxDepth} / ${ROUND.winDepth}`],
      ['LEAVES LEFT', String(state.leaves)],
      ['TIME LEFT', formatTime(state.timeLeft)],
    ];
    for (let i = 0; i < rows.length; i += 1) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = x + 120 + col * 380;
      const cy = y + 170 + row * 72;
      text(rows[i][0], cx, cy, 13, PALETTE.muted, 'left', 'bold');
      text(rows[i][1], cx, cy + 34, 32, PALETTE.ink, 'left', 'bold');
    }
    text('SPACE or click — grow a new tree', FIELD.width / 2, y + panelH - 36, 20, PALETTE.leafDark, 'center', 'bold');
  }

  function drawPaused() {
    context.fillStyle = 'rgba(43, 38, 32, 0.45)';
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    const panelW = 460;
    const panelH = 190;
    const x = (FIELD.width - panelW) / 2;
    const y = (FIELD.height - panelH) / 2;
    context.fillStyle = PALETTE.panel;
    roundRect(context, x, y, panelW, panelH, 16);
    context.fill();
    text('PAUSED', FIELD.width / 2, y + 82, 44, PALETTE.ink, 'center', 'bold');
    text('Press P to resume', FIELD.width / 2, y + 130, 20, PALETTE.muted, 'center');
  }

  /** Paint one frame: the bands, the tree, the rack and the footer for the screen the game is on. */
  function draw(state, screen, best) {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
    context.fillStyle = PALETTE.paper;
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    if (screen === SCREEN_LIBRARY) {
      drawLibrary();
      // The library keeps its own footer: just the BACK button on the paper.
      const buttons = buttonRects(screen, state);
      for (const button of buttons) {
        context.fillStyle = PALETTE.button;
        roundRect(context, button.x, button.y, button.width, button.height, 9);
        context.fill();
        text(button.label, button.x + button.width / 2, button.y + 28, 15, PALETTE.buttonText, 'center', 'bold');
      }
      return;
    }
    // Rack band (tan) behind the tiles, then the illustrated tree.
    context.fillStyle = PALETTE.rackBand;
    context.fillRect(0, 516, FIELD.width, 124);
    drawTreeBackdrop();
    // Header band (dark green) and footer band (dark green) frame the game;
    // drawn after the backdrop so no canopy blob ever crosses their text.
    context.fillStyle = PALETTE.headerGreen;
    context.fillRect(0, 0, FIELD.width, 72);
    context.fillRect(0, 648, FIELD.width, 72);
    if (screen === SCREEN_TITLE) drawTitleHeader();
    else drawHud(state, best);
    drawBranches(state);
    drawNodes(state, screen);
    drawRack(state, screen);
    drawFooter(state, screen);
    if (screen === SCREEN_PAUSED) drawPaused();
    else if (screen === SCREEN_OVER) drawOver(state, best);
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw, view };
}
