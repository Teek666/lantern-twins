# 🏮 Lantern Twins — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Teek666/lantern-twins/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Teek666/lantern-twins/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A complete spot-the-difference game in the browser. **Teek**, a yellow
lantern frog in a brown newsboy cap, grey waistcoat and long herringbone
coat, keeps finding his evenings slightly rearranged: every scene is drawn
twice, and the twin hides **7 differences**. Tap one on either picture and a
numbered ring marks it on both, while the counter keeps track of how many
remain.

![Cover](screenshots/1-cover.jpg)
![Tavern](screenshots/2-tavern.jpg)
![Harbour](screenshots/3-harbor.jpg)
![Win](screenshots/4-win.jpg)

## What's in the game

- **Three hand-drawn scenes** — the Lantern Tavern (a sign that changes its
  name, a moon that vanishes, a cat that slips away), Rainy Market Street
  (awnings, fruit crates, bunting, one very suspicious green cap) and the
  Harbour at Dusk (lighthouse beam, sail stripes, gulls and a lantern that
  glows blue). Teek stands in every scene, and one difference per scene
  involves him.
- **Exactly seven differences per scene**, all clearly visible — colour
  changes, missing or extra objects, sign text, lit and unlit windows —
  never pixel-hunting. Each scene is drawn twice from the same code, so the
  twin differs in precisely the seven listed places and hit-testing is exact.
- **Ring markers on both panels**, numbered in the order you find them, with
  a found-dots tracker and a big "N left" counter always on screen.
- **Timer, miss counter and 3 hints per scene** — a hint pulses a dashed
  ring around one unfound difference. Score rewards speed and care:
  1000 minus time, misses and hints.
- **Level select with live scene previews** and best scores kept locally,
  level-complete and overall win screens, replay and restart.
- **Phone-first touch** — panels stack vertically on narrow screens with big
  tap targets; side by side on desktop. Mouse works everywhere; no keyboard
  or hover needed.
- **All art drawn in code on canvas, all sound synthesised with WebAudio** —
  no image or audio files, no library, no network; the whole game is static
  files in `game/` and plays offline.

## Run it

Open `game/index.html` in any browser, or serve the folder:

```sh
node serve.ts   # then open http://localhost:8080
```

Hand-in check (copies `game/` + `screenshots/` and builds the dossier):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/js/scenes.js` — the three scenes and their seven differences each
- `game/js/art.js` — shared canvas art: Teek, lanterns, cats, barrels, signs
- `game/js/main.js` — game state, tap input, HUD, overlays, scoring
- `game/js/audio.js` — WebAudio synth cues
- `main.ts` — hand-in program; `vendor/makefun-game.ts` — kit library
