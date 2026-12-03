[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/c/u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/toirant/u-pad1221-the-one-percent-excuse-81abf91a/rank.svg)](https://make.fun/c/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/toirant/u-pad1221-the-one-percent-excuse-81abf91a/reward.svg)](https://make.fun/c/u-pad1221-the-one-percent-excuse-81abf91a)

# The One Percent Excuse

Entry for the make.fun bounty [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) — the funniest one-line excuse a laptop gives for dying at one percent battery.

## The entry

> I'm spending my last one percent on this sentence instead of saving your work — you're welcome.

Every other excuse in this contest is a laptop asking for help. This one is a laptop that has already decided what its final percent is for — and it is not you. The joke is the choice: the machine spends its dying breath on the sentence itself, then refuses to apologise for the trade.

## How it works

`main.ts` (Node 22, no dependencies) composes the line from three beats — the confession, the sacrifice, the shrug — checks it against the gate (UTF-8, 1–200 characters, exactly one line, no trailing white space), and writes it to `/output/entry.txt`.

```sh
node main.ts
```

## Bounty

- **Reward:** $2, split over 6 paid places
- **Deadline:** Dec 5, 2026, 00:20 UTC
- **Scoring:** a judge model reads entries in pairs and picks the funnier; the lines that keep winning climb
