// Root & Branch — the game's rules and state, with no drawing and no browser
// in it: the word tree, the tile rack, the deck, attaching morphemes, score,
// leaves, the round timer and the win/lose conditions. step() advances one
// fixed step; attach() is the one move of the game: pick a tile, pick a word
// on the tree, and the two join only when they make a real word in the
// dictionary. Nothing here allocates after createWorld returns.
import { FIELD, RACK, ROUND, TREE } from './config.js';
import { WORDS, DEPTH3_ROOTS, FAMILIES, familyAffixes, childrenOf } from './dict.js';
import { shuffled } from './random.js';

export const EVENT_GROW = 1;
export const EVENT_WRONG = 2;
export const EVENT_WIN = 4;
export const EVENT_OVER = 8;
export const EVENT_REFRESH = 16;

/** Every distinct affix in the whole dictionary, for the tile deck. */
const ALL_AFFIXES = (() => {
  const seen = new Map();
  for (const entry of WORDS.values()) {
    if (!entry.affix) continue;
    const key = `${entry.type}:${entry.affix}`;
    if (!seen.has(key)) seen.set(key, { affix: entry.affix, type: entry.type });
  }
  return [...seen.values()];
})();

/** The 12 roots the library screen shows: the 9 depth-3 roots, then ACT, FORM, PORT. */
export const LIBRARY_ROOTS = (() => {
  const roots = DEPTH3_ROOTS.slice();
  for (const extra of ['ACT', 'FORM', 'PORT']) if (!roots.includes(extra)) roots.push(extra);
  return roots.slice(0, 12);
})();

/** Three sample derivatives of a root, for the library cards. */
export function librarySamples(root) {
  const out = [];
  for (const entry of WORDS.values()) {
    if (entry.root === root && entry.depth === 1) out.push(entry.word);
    if (out.length >= 3) break;
  }
  return out;
}

/** How many words one root's family holds, root included. */
export function familyWordCount(root) {
  let count = 0;
  for (const entry of WORDS.values()) if (entry.root === root) count += 1;
  return count;
}

export function rootMeaning(root) {
  const found = FAMILIES.find(([r]) => r === root);
  return found ? found[1] : '';
}

/** Node width for a word at the given font size. */
export function nodeWidth(word, fontSize) {
  return Math.min(280, Math.max(84, 26 + Math.round(word.length * fontSize * 0.62)));
}

/** The rectangle of rack tile `index` (0-11). */
export function tileRect(index) {
  const total = ROUND.rackSize * RACK.tileWidth + (ROUND.rackSize - 1) * RACK.gap;
  const x0 = Math.round((FIELD.width - total) / 2);
  return {
    x: x0 + index * (RACK.tileWidth + RACK.gap),
    y: RACK.y,
    width: RACK.tileWidth,
    height: RACK.tileHeight,
  };
}

/** The clickable buttons of a screen, in field coordinates. */
export function buttonRects(screen, state) {
  const list = [];
  if (screen === 'play') {
    list.push({ id: 'refresh', x: 1012, y: 656, width: 132, height: 44, label: `NEW TILES (${state.refreshesLeft})` });
    list.push({ id: 'library', x: 1152, y: 656, width: 104, height: 44, label: 'LIBRARY' });
  } else if (screen === 'title') {
    list.push({ id: 'library', x: 1152, y: 656, width: 104, height: 44, label: 'LIBRARY' });
  } else if (screen === 'library') {
    list.push({ id: 'back', x: 1152, y: 656, width: 104, height: 44, label: 'BACK' });
  }
  return list;
}

export function createWorld(random) {
  const state = {
    root: '',
    meaning: '',
    nodes: [],
    rack: [],
    deck: [],
    selectedTile: -1,
    cursorId: 0,
    score: 0,
    leaves: ROUND.leaves,
    maxDepth: 0,
    wordsGrown: 0,
    timeLeft: ROUND.seconds,
    refreshesLeft: ROUND.refreshMax,
    feedback: { text: '', kind: 'info', until: 0 },
    elapsed: 0,
    over: false,
    won: false,
    overReason: '',
    round: 0,
  };
  let nextNodeId = 1;
  let nextTileId = 1;

  function layout() {
    const byDepth = [[], [], [], []];
    for (const node of state.nodes) byDepth[node.depth].push(node);
    for (let depth = 0; depth < byDepth.length; depth += 1) {
      const row = byDepth[depth];
      row.sort((a, b) => a.parentId - b.parentId || (a.word < b.word ? -1 : 1));
      const gap = 14;
      const total = row.reduce((sum, n) => sum + n.width, 0) + gap * Math.max(0, row.length - 1);
      let x = Math.round((FIELD.width - total) / 2);
      const y = TREE.rowY[depth];
      for (const node of row) {
        node.x = x;
        node.y = y - TREE.nodeHeight / 2;
        node.height = TREE.nodeHeight;
        x += node.width + gap;
      }
    }
  }

  function addNode(word, parentId, depth) {
    const node = {
      id: nextNodeId,
      word,
      parentId,
      depth,
      x: 0,
      y: 0,
      width: nodeWidth(word, depth === 0 ? 34 : 26),
      height: TREE.nodeHeight,
    };
    nextNodeId += 1;
    state.nodes.push(node);
    layout();
    return node;
  }

  function dealTile() {
    if (state.deck.length === 0) {
      state.deck = shuffled(random, ALL_AFFIXES);
    }
    // From the front: the deck starts with this family's own affixes, so the
    // first rack can always grow the tree.
    const drawn = state.deck.shift();
    return { id: nextTileId, affix: drawn.affix, type: drawn.type };
  }

  function fillRack() {
    while (state.rack.length < ROUND.rackSize) {
      state.rack.push(dealTile());
      nextTileId += 1;
    }
  }

  function setFeedback(text, kind) {
    state.feedback = { text, kind, until: state.elapsed + 4 };
  }

  function reset() {
    state.round += 1;
    const root = DEPTH3_ROOTS[Math.floor(random() * DEPTH3_ROOTS.length)];
    state.root = root;
    state.meaning = rootMeaning(root);
    state.nodes = [];
    state.rack = [];
    nextNodeId = 1;
    // The deck starts with this family's own affixes, so the first rack can
    // always grow the tree, then the whole dictionary's affixes, twice over.
    const family = familyAffixes(root);
    const rest = ALL_AFFIXES.filter(
      (a) => !family.some((f) => f.affix === a.affix && f.type === a.type),
    );
    state.deck = [
      ...shuffled(random, family),
      ...shuffled(random, rest),
      ...shuffled(random, ALL_AFFIXES),
    ];
    state.selectedTile = -1;
    state.score = 0;
    state.leaves = ROUND.leaves;
    state.maxDepth = 0;
    state.wordsGrown = 0;
    state.timeLeft = ROUND.seconds;
    state.refreshesLeft = ROUND.refreshMax;
    state.feedback = { text: '', kind: 'info', until: 0 };
    state.elapsed = 0;
    state.over = false;
    state.won = false;
    state.overReason = '';
    const rootNode = addNode(root, 0, 0);
    state.cursorId = rootNode.id;
    fillRack();
    setFeedback(`Grow ${root} — ${state.meaning}. Click a tile, then a word.`, 'info');
  }

  /** The title screen's example tree: STRUCT, grown all the way to depth 3. */
  function demo() {
    state.round = 0;
    state.root = 'STRUCT';
    state.meaning = 'to build';
    state.nodes = [];
    state.rack = [];
    nextNodeId = 1;
    state.selectedTile = -1;
    state.score = 0;
    state.leaves = ROUND.leaves;
    state.maxDepth = 3;
    state.wordsGrown = 10;
    state.timeLeft = ROUND.seconds;
    state.refreshesLeft = ROUND.refreshMax;
    state.feedback = { text: '', kind: 'info', until: 0 };
    state.elapsed = 0;
    state.over = false;
    state.won = false;
    state.overReason = '';
    addNode('STRUCT', 0, 0);
    addNode('STRUCTURE', 1, 1);
    addNode('CONSTRUCT', 1, 1);
    addNode('INSTRUCT', 1, 1);
    addNode('DESTRUCT', 1, 1);
    addNode('STRUCTURED', 2, 2);
    addNode('CONSTRUCTION', 3, 2);
    addNode('INSTRUCTION', 4, 2);
    addNode('DESTRUCTION', 5, 2);
    addNode('RECONSTRUCT', 3, 2);
    const win = addNode('RECONSTRUCTION', 10, 3);
    state.cursorId = win.id;
    // The demo rack: the tiles the example tree grew from, plus a few more.
    const demoTiles = [
      { affix: 'URE', type: 's' }, { affix: 'CON', type: 'p' }, { affix: 'IN', type: 'p' },
      { affix: 'DE', type: 'p' }, { affix: 'D', type: 's' }, { affix: 'ION', type: 's' },
      { affix: 'RE', type: 'p' }, { affix: 'IVE', type: 's' }, { affix: 'OR', type: 's' },
      { affix: 'ING', type: 's' }, { affix: 'FUL', type: 's' }, { affix: 'NESS', type: 's' },
    ];
    state.rack = demoTiles.map((t, index) => ({ id: nextTileId + index, affix: t.affix, type: t.type }));
    nextTileId += demoTiles.length;
    state.deck = shuffled(random, ALL_AFFIXES);
  }

  function nodeById(id) {
    return state.nodes.find((n) => n.id === id) || null;
  }

  /** The word a tile would make on a node, or null when it makes no word. */
  function joinedWord(tile, node) {
    const word = tile.type === 'p' ? tile.affix + node.word : node.word + tile.affix;
    const entry = WORDS.get(word);
    if (!entry || entry.parent !== node.word) return null;
    return entry;
  }

  /**
   * The one move: attach rack tile `tileIndex` to node `nodeId`. A branch grows
   * only when the joined word is in the dictionary with this node as its
   * parent; anything else costs a leaf.
   */
  function attach(tileIndex, nodeId) {
    if (state.over) return { ok: false, reason: 'round over' };
    const tile = state.rack[tileIndex];
    const node = nodeById(nodeId);
    if (!tile || !node) return { ok: false, reason: 'nothing selected' };
    const entry = joinedWord(tile, node);
    if (!entry) {
      state.leaves -= 1;
      state.selectedTile = -1;
      const tried = tile.type === 'p' ? tile.affix + node.word : node.word + tile.affix;
      setFeedback(`${tried} is not a word — a leaf falls.`, 'bad');
      if (state.leaves <= 0) {
        state.over = true;
        state.overReason = 'OUT OF LEAVES';
        return { ok: false, reason: 'no leaves', events: EVENT_WRONG | EVENT_OVER };
      }
      return { ok: false, reason: 'not a word', events: EVENT_WRONG };
    }
    const grown = addNode(entry.word, node.id, entry.depth);
    state.wordsGrown += 1;
    state.maxDepth = Math.max(state.maxDepth, entry.depth);
    const points = ROUND.pointsPerDepth * entry.depth;
    state.score += points;
    state.rack.splice(tileIndex, 1);
    state.rack.push(dealTile());
    nextTileId += 1;
    state.selectedTile = -1;
    state.cursorId = grown.id;
    setFeedback(`${entry.word} grew! +${points} points.`, 'good');
    if (entry.depth >= ROUND.winDepth) {
      state.score += ROUND.winBonus;
      state.over = true;
      state.won = true;
      state.overReason = 'TREE COMPLETE!';
      setFeedback(`${entry.word} reached depth ${ROUND.winDepth} — tree complete! +${ROUND.winBonus} bonus.`, 'good');
      return { ok: true, word: entry.word, points, events: EVENT_GROW | EVENT_WIN | EVENT_OVER };
    }
    return { ok: true, word: entry.word, points, events: EVENT_GROW };
  }

  /** A fresh rack: free, at most 3 times a round. */
  function refreshRack() {
    if (state.over) return false;
    if (state.refreshesLeft <= 0) {
      setFeedback('No new tiles left this round.', 'bad');
      return false;
    }
    state.refreshesLeft -= 1;
    state.rack = [];
    fillRack();
    state.selectedTile = -1;
    setFeedback(`Fresh tiles — ${state.refreshesLeft} new rack${state.refreshesLeft === 1 ? '' : 's'} left.`, 'info');
    return true;
  }

  /** Every legal move right now, for the autopilot and for play-testing. */
  function validMoves() {
    const moves = [];
    for (let t = 0; t < state.rack.length; t += 1) {
      for (const node of state.nodes) {
        const entry = joinedWord(state.rack[t], node);
        if (entry) moves.push({ tile: t, nodeId: node.id, word: entry.word, depth: entry.depth });
      }
    }
    return moves;
  }

  /** The deepest legal move (ties: the first in rack order). */
  function bestMove() {
    let best = null;
    for (const move of validMoves()) {
      if (!best || move.depth > best.depth) best = move;
    }
    return best;
  }

  /** Move the keyboard cursor between nodes: left/right along a row, up to the parent, down to the first child. */
  function moveCursor(direction) {
    const current = nodeById(state.cursorId) || state.nodes[0];
    if (!current) return;
    if (direction === 'up') {
      const parent = nodeById(current.parentId);
      if (parent) state.cursorId = parent.id;
      return;
    }
    if (direction === 'down') {
      const kids = state.nodes.filter((n) => n.parentId === current.id);
      if (kids.length > 0) state.cursorId = kids[0].id;
      return;
    }
    const row = state.nodes
      .filter((n) => n.depth === current.depth)
      .sort((a, b) => a.x - b.x);
    const at = row.findIndex((n) => n.id === current.id);
    if (direction === 'left' && at > 0) state.cursorId = row[at - 1].id;
    if (direction === 'right' && at < row.length - 1) state.cursorId = row[at + 1].id;
  }

  /** One fixed step: the round clock, and feedback that fades. */
  function step(dt, playing) {
    let events = 0;
    state.elapsed += dt;
    if (playing && !state.over) {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        state.over = true;
        state.overReason = "TIME'S UP";
        events |= EVENT_OVER;
      }
    }
    if (state.feedback.text && state.elapsed > state.feedback.until) {
      state.feedback = { text: '', kind: 'info', until: 0 };
    }
    return events;
  }

  function stats() {
    return {
      score: state.score,
      words: state.wordsGrown,
      depth: state.maxDepth,
      leaves: state.leaves,
      timeLeft: Math.ceil(state.timeLeft),
      refreshesLeft: state.refreshesLeft,
      root: state.root,
      nodes: state.nodes.length,
    };
  }

  reset();
  return {
    state, reset, demo, step, attach, refreshRack,
    validMoves, bestMove, moveCursor, nodeById, stats,
    childrenOf, LIBRARY_ROOTS, librarySamples, familyWordCount, rootMeaning,
  };
}
