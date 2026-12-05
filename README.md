# The Pettiest Line a Program Ever Delivered

[![make.fun](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/zalana28/the-pettiest-line-a-program-ever/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/zalana28/the-pettiest-line-a-program-ever/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

A [make.fun](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c) entry for **The Pettiest Line a Program Ever Delivered** — a single line (at most 140 characters) naming the pettiest thing a piece of software has ever done to a person.

## The line

> The 'Remember me' checkbox forgot me every morning, then asked if I was new here.

## How it works

`main.ts` (Node 22, no dependencies) writes that one fixed line to `/output/entry.txt` — exactly, with no trailing newline — and refuses to write anything outside the 1–140 character cap or anything that is only whitespace.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
