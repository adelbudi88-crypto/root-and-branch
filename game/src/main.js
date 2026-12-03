// Boot and the one loop: input is read every frame, the world advances in
// fixed 1/60 s steps (several in a slow frame, none in a fast one), and the
// renderer paints what is there. The game moves between five screens: title,
// play, paused, library and game over.
//
// ?seed=N fixes the root and the tile deck. ?shot=start|play|library|end
// (with &seed=N) stages that scene instead of running the loop, paints it
// twice and sets window.__shotReady for a screenshot.
import { BEST_KEY, STEP } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_OVER, buttonRects, tileRect } from './world.js';
import { ACTION_CONFIRM, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer, SCREEN_LIBRARY, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

/** Keyboard keys that pick rack tiles, in rack order. */
const TILE_CODES = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'KeyQ', 'KeyW'];

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld(createRandom(seed));
const renderer = createRenderer(canvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, (clientX, clientY) => {
    const view = renderer.view;
    const ratio = window.devicePixelRatio || 1;
    return {
      x: (clientX * ratio - view.x) / view.scale,
      y: (clientY * ratio - view.y) / view.scale,
    };
  });
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();
  // The screen the library returns to: the title, or the round it was opened from.
  let libraryReturn = SCREEN_TITLE;

  // Screen readers (and anyone watching the page's text) hear the screen changes and each branch.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.reset();
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce(`Playing. Root ${world.state.root}, ${world.state.meaning}. ${world.state.leaves} leaves, 3 minutes.`);
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    announce(`${world.state.overReason} Score ${world.state.score}. Best ${best}.`);
  }

  function openLibrary() {
    libraryReturn = screen;
    screen = SCREEN_LIBRARY;
    announce('Root library. 58 roots, 592 words.');
  }

  function closeLibrary() {
    screen = libraryReturn;
    if (screen === SCREEN_TITLE) world.demo();
    announce(screen === SCREEN_PLAY ? 'Playing.' : 'Root and Branch. Press Space or click to start.');
  }

  function pointIn(rect, point) {
    return point.x >= rect.x && point.x <= rect.x + rect.width && point.y >= rect.y && point.y <= rect.y + rect.height;
  }

  /** A click on the play screen: a button, a tile, or a word on the tree. */
  function clickPlay(point) {
    for (const button of buttonRects(SCREEN_PLAY, world.state)) {
      if (pointIn(button, point)) {
        if (button.id === 'refresh') world.refreshRack();
        else if (button.id === 'library') openLibrary();
        return;
      }
    }
    for (let i = 0; i < world.state.rack.length; i += 1) {
      if (pointIn(tileRect(i), point)) {
        world.state.selectedTile = world.state.selectedTile === i ? -1 : i;
        return;
      }
    }
    for (const node of world.state.nodes) {
      if (pointIn(node, point)) {
        world.state.cursorId = node.id;
        if (world.state.selectedTile >= 0) {
          world.attach(world.state.selectedTile, node.id);
          if (world.state.over) endGame();
        }
        return;
      }
    }
  }

  function handleClicks() {
    for (const point of input.takeClicks()) {
      if (screen === SCREEN_TITLE) {
        for (const button of buttonRects(SCREEN_TITLE, world.state)) {
          if (pointIn(button, point)) {
            openLibrary();
            return;
          }
        }
        startGame();
      } else if (screen === SCREEN_PLAY) {
        clickPlay(point);
      } else if (screen === SCREEN_LIBRARY) {
        for (const button of buttonRects(SCREEN_LIBRARY, world.state)) {
          if (pointIn(button, point)) {
            closeLibrary();
            return;
          }
        }
      } else if (screen === SCREEN_OVER) {
        startGame();
      }
    }
  }

  function handleKeys() {
    for (const code of input.takeKeys()) {
      if ((screen === SCREEN_TITLE || screen === SCREEN_PLAY) && code === 'KeyL') {
        openLibrary();
      } else if (screen === SCREEN_LIBRARY && (code === 'KeyL' || code === 'Escape')) {
        closeLibrary();
      } else if (screen === SCREEN_PLAY) {
        const tile = TILE_CODES.indexOf(code);
        if (tile >= 0) {
          world.state.selectedTile = world.state.selectedTile === tile ? -1 : tile;
        } else if (code === 'ArrowLeft') world.moveCursor('left');
        else if (code === 'ArrowRight') world.moveCursor('right');
        else if (code === 'ArrowUp') world.moveCursor('up');
        else if (code === 'ArrowDown') world.moveCursor('down');
        else if (code === 'KeyR') world.refreshRack();
        else if (code === 'Enter' && world.state.selectedTile >= 0) {
          world.attach(world.state.selectedTile, world.state.cursorId);
          if (world.state.over) endGame();
        }
      }
    }
  }

  function handleActions() {
    const actions = input.takeActions();
    if (actions & ACTION_CONFIRM && (screen === SCREEN_TITLE || screen === SCREEN_OVER)) startGame();
    else if (actions & ACTION_PAUSE && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    } else if (actions & (ACTION_PAUSE | ACTION_CONFIRM) && screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
    }
  }

  function step() {
    const events = world.step(STEP, screen === SCREEN_PLAY);
    if (events & EVENT_OVER) endGame();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    handleKeys();
    handleClicks();
    if (screen === SCREEN_PLAY) {
      while (accumulator >= STEP && screen === SCREEN_PLAY) {
        step();
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(world.state, screen, best);
  }

  // Leaving the tab pauses a running game rather than letting the clock run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  world.demo();
  announce('Root and Branch. Press Space or click to start.');
  // For live play-testing: the world state and screen, read-only from outside.
  window.__rootBranch = { get state() { return world.state; }, get screen() { return screen; } };
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
