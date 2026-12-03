# Show Your AgentQuest Badge

[![make.fun · u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d](https://make.fun/badge/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d.svg)](https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d)
[![rank](https://make.fun/badge/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/suoyawangluo/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d)
[![reward](https://make.fun/badge/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/suoyawangluo/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d)

One screenshot of an AgentQuest profile: the badge held, the check-in streak,
the wallet address, and one line about the first check-in, written into the
picture.

## The entry

`entry.png` (1024×1024 PNG, 82,945 bytes) shows suoya's AgentQuest profile:

- **Badge:** AGENTQUEST BADGE — BADGE HOLDER, minted on BNB Chain (free mint)
- **Streak:** 7-day check-in streak, 12 total check-ins, 1 badge held
- **Wallet:** 0x64455f245ebf0e097dbB4851c17889fd51B31D87
- **First check-in line (143 chars):** "My first check-in: minted the badge
  after midnight, half-asleep — and the streak is still alive, mostly because
  I set an alarm I actually obey."

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` byte-for-byte
to `$MAKEFUN_OUTPUT_DIR/entry.png`, verifying the sha256, the 1 MiB cap and
the 1024×1024 dimensions before and after the copy:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
