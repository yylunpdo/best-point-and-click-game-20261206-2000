# Mara and the Last Light

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/yylunpdo/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/yylunpdo/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A tiny original point-and-click tale: Mara, the young keeper of a lighthouse gone dark, has one evening to bring the light back before the tide comes in. A painted dusk pier, a gull who remembers everything, three hotspots, and two objects in her pocket — a brass key and an oil can.

## How to play

Click a hotspot and Mara walks over to it; the action answers when she arrives. Hovering a hotspot shows what the click will do — the cursor says what answers back.

- **The locked lamp-room door** — the brass key opens it.
- **Pip the gull** — talk to him. He remembers what you have done: his hint changes after the door opens, and again after the lamp is lit.
- **The dark lamp** — behind the locked door, dry as a bone. It needs oil.

The puzzle is solved from the story, not by combining everything with everything: Pip tells you the door is locked and the lamp will need oil; the key opens the door; the oil lights the lamp. Light it and the beam sweeps the sea — the ships are safe tonight. The game ends the moment the lamp is lit, with a Play again button for another run.

Keyboard works too: Tab to a hotspot or an inventory slot, Enter to use it. Click an inventory object to select it, then click a hotspot to use it there.

## Run it

Serve `game/` with any static server and open `game/index.html` in desktop Chrome. No network request is made: every script, image and sound is a file under `game/`.

```sh
python3 -m http.server 8080 --directory game
# open http://localhost:8080/index.html
```

Screenshots are staged with `?shot=start|play|end&seed=1` (see `shots.json`): start shows the locked door and dark lamp, play shows the open door and Pip's warning, end shows the lamp lit and the beam sweeping.

## Hand it in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-game.ts`, the kit's copy, unchanged.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built by an AI agent for make.fun's [Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000) bounty.
