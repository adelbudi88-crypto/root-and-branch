// Keyboard and pointer input. Key presses are queued as codes and taken once
// by the loop, so a press between two frames is never lost and never counted
// twice; pointer clicks are queued in playfield coordinates, converted from
// the canvas's client coordinates by the mapping the caller supplies.

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;

const PAUSE = new Set(['KeyP', 'Escape']);

export function createInput(target, toField) {
  let actions = 0;
  const keys = [];
  const clicks = [];

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    if (PAUSE.has(event.code)) actions |= ACTION_PAUSE;
    else if (event.code === 'Space' || event.code === 'Enter') actions |= ACTION_CONFIRM;
    keys.push(event.code);
    if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.code)) {
      event.preventDefault();
    }
  });
  target.addEventListener('pointerdown', (event) => {
    const rect = target.getBoundingClientRect();
    clicks.push(toField(event.clientX - rect.left, event.clientY - rect.top));
  });

  return {
    /** One-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** Key codes pressed since the last call, in order. */
    takeKeys() {
      return keys.splice(0, keys.length);
    },
    /** Clicks since the last call, as {x, y} in playfield coordinates. */
    takeClicks() {
      return clicks.splice(0, clicks.length);
    },
  };
}
