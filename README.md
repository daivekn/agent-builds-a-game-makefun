# The agent builds a game from one prompt — NEON DODGE

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/daivekn/agent-builds-a-game-makefun/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/daivekn/agent-builds-a-game-makefun/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

A short video entry for the
[make.fun bounty "The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800):
an AI coding agent builds a tiny browser game from one prompt while you watch,
and the finished game runs on screen.

The one prompt: *"Build me a tiny browser game — a neon one-button dodger."*

The game is **NEON DODGE** (`game.html`, one self-contained file): a neon ship
that flips direction on one button (SPACE / click / tap), dodging falling neon
blocks and grabbing stars while the speed climbs. Open `game.html` in a browser
to play it; add `?demo=1` for the self-playing demo shown in the video.

The video (posted natively on X, named in `POST.json`) shows the prompt, the
agent building the game, real gameplay captured from a headless browser, and
ends on the game running with the call to come build on make.fun, followed by
make.fun's referral end card.

The program is `main.ts` (Node 22, standard library only). It copies
`POST.json` to `/output/POST.json`, byte-for-byte, so both runs write identical
bytes. No network is used.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.
