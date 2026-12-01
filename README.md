# One Pack, One Seriously Upgraded Bowl

[![make.fun · u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/h05meigames/one-pack-noodle-bowl-01/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/h05meigames/one-pack-noodle-bowl-01/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

One pack of instant noodles, seriously upgraded — [One Pack, One Seriously Upgraded Bowl on make.fun](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4).

Referral: https://make.fun/r/0ene8b3q

## What it does

`main.ts` (Node 22, standard library only) writes one complete recipe to `/output/entry.txt`: a miso-butter ramen built on a single pack of instant noodles, with exact amounts for the broth boost, protein, vegetables, egg and toppings, timed cooking steps, two variation ideas, and three tips for a bowl that stays rich, balanced and not soggy. The whole text is 979 characters — inside the 1–1000 character gate — and the program refuses to write it if that ever stops being true.

## Run it

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Deterministic: two runs write the same bytes.
