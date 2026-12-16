# spot-difference-makefun-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/recx82-ship-it/spot-difference-makefun-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/recx82-ship-it/spot-difference-makefun-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

## Twinlight Atlas — spot the difference

Entry for make.fun's "Make the best spot the difference game" bounty.

Four hand-painted canvas scenes — Emberwick Harbour at dusk, the Starwatch
Observatory under aurora, the Amber Oasis at midday, and the Coral Kingdom —
each shown as a pair of twins with **8 quiet changes** hiding between them:
a lighthouse band recoloured, a gull gone from the flock, a telescope swung
to a new star, a treasure chest slammed shut.

- Click either picture to mark a change; found differences ring in teal and
  gold on both twins, with a counter and pip tray tracking what remains.
- Streaks pay bonus points; wrong clicks cost 40 points and 5 seconds.
- Three hints per scene ring the neighbourhood of one unfound change.
- A shrinking time bar, low-time pulse and ticking clock keep pressure on.
- Keyboard play too: arrows move the reticle, Enter marks, H hints, 1–4 jump
  between scenes, P pauses, R restarts.
- Synthesized WebAudio chimes; no assets, no network, no build step.

## Play it

Serve `game/` with any static server and open `index.html` in desktop Chrome,
or just open the file directly — every script is a plain file under `game/`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node standard library only) copies `game/` and `screenshots/` to
the output directory and writes `dossier.json` with the kit's `buildDossier`.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
