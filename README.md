# Root & Branch — a word-family tree game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/adelbudi88-crypto/root-and-branch/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/adelbudi88-crypto/root-and-branch/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Grow a word tree. Each round gives you one **root word** (ACT, LIGHT, STRUCT,
…). Click a morpheme tile (a prefix like `RE-` or a suffix like `-ING`), then
click a word on the tree. If the two join into a real English word, the branch
grows and you score **40 points × the new word's depth**. If they don't make a
word, a leaf falls. **Reach depth 3 to win the round.** 5 leaves, 180 seconds.

- 58 roots, 592 words, every word checked by exact concatenation (no spelling
  changes: REACT + ION = REACTION, never a dropped letter).
- Controls: mouse (click a tile, then a word), or keys `1–0, Q, W` for tiles,
  arrows to move between words, `ENTER` to attach, `R` for fresh tiles
  (3 per round), `L` for the root library, `P` to pause.
- Runs in desktop Chrome from static files, no install, no network.

## Play locally

```sh
python3 -m http.server 8080 --directory game
# open http://localhost:8080
```

Screenshots: `?shot=start|play|library|end&seed=N` stages a scene.
