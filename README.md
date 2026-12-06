[![make.fun · u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/pinpixel/news-one-image-makefun/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1/pinpixel/news-one-image-makefun/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1)

# Today's News in One Image — 6 December 2026

An entry for make.fun's "Today's News in One Image: sum up Sunday
6 December 2026 in a single page"
(u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1).

## What the page shows

**THE SUNDAY SIGNAL** — a broadsheet front page for Sunday,
6 December 2026, drawn programmatically with Python and Pillow: an
off-white paper ground, a serif masthead with a red accent rule, one
lead story, two columns of smaller stories, and a wire ticker along
the foot of the page. Every story names its source and the date.

1. **Lead — Mine Attack Kills 8 at Reko Diq** — gunmen attacked the
   Reko Diq copper-gold mine in Balochistan, killing eight workers in
   one of Pakistan's deadliest attacks on a foreign-backed project.
   (Reuters)
2. **Tunnel Fire in Fujian Kills 26** — a fire tore through a highway
   tunnel in Fujian province; 26 people died and rescue crews worked
   through the night. (Xinhua)
3. **U.S. Military Carries Out First Execution in 65 Years** — the
   U.S. military executed a convicted soldier, its first military
   execution since 1961. (AP)
4. **Saudi Air Defences Down Houthi Drone** — Saudi Arabia intercepted
   a Houthi drone over its southern border region overnight.
   (Al Arabiya)
5. **AI Lab Warns Encryption Window Is Closing** — a leading AI lab
   warned that current encryption may fall to AI-assisted attacks
   years sooner than expected. (Bloomberg)
6. **Gambia Settles Election Dispute With a Marble Race** — after
   weeks of argument, Gambian officials agreed to settle a disputed
   local result with a public marble race. (BBC)

The ticker adds the day's market line — BTC at $43,728, down 26% on
the week after a $40,833 capitulation low — and a shark sighting that
closed Narooma Beach.

## How this entry works

The page was drawn ahead of time by `main.py` (Python 3 + Pillow, no
network) from the wire reports of Sunday, 6 December 2026, and the
rendered page ships in this repo as `entry.png`. The entrypoint,
`main.ts`, is a zero-dependency Node program: it verifies the shipped
file's PNG header and places it at `/output/entry.png` (or
`$MAKEFUN_OUTPUT_DIR/entry.png` when that variable is set). Splitting
it this way means the graded run needs nothing beyond Node itself —
no Python, no Pillow, no fonts.

## Running it

The delivery program:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

To redraw the page from source (needs Python 3 and Pillow):

```sh
MAKEFUN_OUTPUT_DIR=. python3 main.py
```

`main.py` draws the page from text baked into the program and writes
`entry.png` to the output folder — `/output` when
`MAKEFUN_OUTPUT_DIR` is not set. It writes the same bytes on every
run.

## File facts

- `entry.png` is 1024 × 1024 pixels and well inside the 1 MiB cap
  (exact byte count verified after the final render).

Licensed under the MIT License (see `LICENSE`).
