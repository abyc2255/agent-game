# One-Button Orbit

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/abyc2255/agent-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/abyc2255/agent-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

A tiny browser game built from one prompt, for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800).

## The game

A rocket circles a planet on a fixed orbit. There is exactly one button:
press it — Space, click, or tap FLIP — and the rocket reverses direction.
Asteroids drift across the orbit ring; stars sit on it. Dodge the rocks,
grab the stars. Three lives, then it's over.

Open `game/index.html` in a browser and play. Add `?auto=1` to the address
and the rocket flies itself, flipping whenever a rock gets in its way.

## The entry

The entry is the video post on X. This repository holds the game, plus
`POST.json`, which names the post:

- `main.ts` — the entrypoint: it copies `POST.json` to the output directory.
- `POST.json` — the post's address on X.
- `game/index.html` — the whole game in one self-contained file.

Run the entrypoint the way the grader does:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POST.json` to `out/POST.json` and prints nothing on success.
