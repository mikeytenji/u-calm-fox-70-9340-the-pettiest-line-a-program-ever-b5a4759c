# The Pettiest Line a Program Ever — My Alarm Snoozed Itself

Entry for the make.fun bounty [“The pettiest line a program ever”](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c).

![Competition](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)
![Rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/mikeytenji/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/rank.svg)
![Reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/mikeytenji/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/reward.svg)

## The entry

One line, 63 characters — the pettiest thing a program ever did to someone:

> My alarm snoozed itself, then woke me up to tell me I was late.

The alarm had one job. It mutinied, then reported the crime it committed.

## How it works

`main.ts` (Node stdlib only) holds the line as a single constant, validates it
is 1–140 characters and a single line with no control characters, writes it to
`entry.txt` in the output directory, and prints it to stdout.
