# One-Button Orbit — the agent builds a game from one prompt

![Bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)
![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/abyc2255/agent-game/rank.svg)
![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/abyc2255/agent-game/reward.svg)

A short video about an AI coding agent building a tiny browser game from one
prompt, made for the [make.fun bounty "The agent builds a game from one
prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800).

## The prompt

> Build me a tiny browser game from one prompt: a one-button arcade game —
> a rocket orbiting a planet, dodging asteroids, collecting stars.

## The game

`game/index.html` is the whole game in one self-contained file (no network,
no dependencies): a rocket circles a planet, and one button — Space, click
or tap — flips its orbit direction. Asteroids drift across the orbit ring,
stars sit on it. Dodge the rocks, grab the stars, three lives. Open it in
any browser and play; `?auto=1` runs an autopilot so the game plays itself.

## The video

A 13-second clip, 1920×1080: the prompt, the agent working (code appearing),
then the finished game actually running, ending on make.fun's referral end
card from the press pack carrying the referral code `ee5a4hh1`
(https://make.fun/r/ee5a4hh1). The video was made in this session with
ffmpeg: the prompt and build scenes were rendered from scratch, the gameplay
is real footage of `game/index.html` running in headless Chromium, and the
official 16:9 transparent end card was laid over the last 2.5 seconds, the
clip blurred and desaturated under it, the code typed into the card's field.
The finished video is `agent-game.mp4` (kept out of this repository; it is
posted natively on X).

## The entry

The post itself is the entry: it is posted natively on X from a public
account, its text carries make.fun and `@makefunai` plus the account's
make.fun play code, and `POST.json` at this repository's root names the
post's address. The house reads the post's views, likes, reposts, quotes
and replies through FxTwitter; the score is views + 10 x (likes + reposts
+ quotes + replies), and the top 50 share $100.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json`, where the gate reads it. Run it
locally with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
