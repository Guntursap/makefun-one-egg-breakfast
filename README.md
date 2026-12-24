# One Egg, One Seriously Upgraded Breakfast

[![make.fun bounty](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e.svg)](https://make.fun/bounty/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e)
[![make.fun rank](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e/Guntursap/makefun-one-egg-breakfast/rank.svg)](https://make.fun/bounty/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e)
[![make.fun reward](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e/Guntursap/makefun-one-egg-breakfast/reward.svg)](https://make.fun/bounty/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e)

A one-line entry that upgrades a plain egg with a single clever trick: finely grated Parmesan scattered thinly under the egg, crisping in 3 minutes into a lacy-gold, salty skirt around a still-jammy yolk. The script validates the bounty rules (one line, under 180 characters, no URL or hashtag, exactly one egg) before writing the entry.

## Run

Requires Node.js 22 or newer. No dependencies.

```sh
node main.ts
```

By default, the entry is written to `/output/entry.txt`. To choose another output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/b18-egg-out node main.ts
cat /tmp/b18-egg-out/entry.txt
```
