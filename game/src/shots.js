// The screenshot scenes behind ?shot=start|play|library|end. Each one plays
// the real rules forward from a fresh world for a fixed script, steered by a
// simple autopilot (always take the deepest legal branch; ask for fresh tiles
// when the rack has no move), so the frame is what a real round looks like
// and the same seed always gives the same frame.
import { STEP } from './config.js';
import { EVENT_OVER } from './world.js';
import { SCREEN_LIBRARY, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** Steps of world time the autopilot lets pass between two moves. */
const PAUSE_STEPS = 15;

/**
 * Play forward with the autopilot until `stop` says enough, then return
 * whether the round ended. One move per call of the loop body.
 */
function autopilot(world, stop) {
  let guard = 0;
  while (!world.state.over && guard < 400) {
    guard += 1;
    const move = world.bestMove();
    if (move) {
      world.attach(move.tile, move.nodeId);
    } else if (world.state.refreshesLeft > 0) {
      world.refreshRack();
    } else {
      break;
    }
    for (let i = 0; i < PAUSE_STEPS; i += 1) {
      if (world.step(STEP, true) & EVENT_OVER) break;
    }
    if (stop(world)) break;
  }
  return world.state.over;
}

/**
 * Set `world` to the named scene (start, play, library or end; any other name
 * is start) and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  if (name === 'library') {
    world.demo();
    return { screen: SCREEN_LIBRARY, best: 0 };
  }
  if (name !== 'play' && name !== 'end') {
    world.demo();
    return { screen: SCREEN_TITLE, best: 0 };
  }
  world.reset();
  if (name === 'play') {
    autopilot(world, (w) => w.state.nodes.length >= 7);
    return { screen: SCREEN_PLAY, best: world.state.score };
  }
  autopilot(world, (w) => w.state.over);
  if (!world.state.over) {
    // The autopilot ran out of moves without winning: let the clock run out
    // so the end scene still shows a finished round with its numbers.
    for (let i = 0; i < 20000 && !world.state.over; i += 1) {
      world.step(STEP, true);
    }
  }
  return { screen: world.state.over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
}
