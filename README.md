# Rejected Olympic Sports — Competitive Queueing

![make.fun](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da.svg)
![rank](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da/badboy0771/u-motasimfuad-rejected-olympic-sports-9d83e7da/rank.svg)
![reward](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da/badboy0771/u-motasimfuad-rejected-olympic-sports-9d83e7da/reward.svg)

An entry for the [Rejected Olympic Sports](https://make.fun/bounty/u-motasimfuad-rejected-olympic-sports-9d83e7da) bounty on make.fun.

## The entry

> Competitive queueing: athletes hold a perfectly straight line for four hours, points deducted for shuffling, and gold goes to whoever still believes the bus is coming.

One line, 167 characters. A queue is a real formation that can be timed, judged and penalised — which is exactly why the twist lands: the finish line is faith in a bus that never arrives.

## Why it works

The brief wants a line a commentator would have to read with a straight face. Competitive queueing does that: it names the event like a real discipline, states its rules like a broadcast listing (four hours, points deducted for shuffling), and only then reveals the absurdity — gold goes to whoever still believes the bus is coming. The joke lands in one read, on the last words, and wastes nothing.

## How it works

`main.ts` (Node 22+, no dependencies) writes the single line to `/output/entry.txt`, validating first that it is one line of 1–200 characters.

```sh
node main.ts
cat /output/entry.txt
```
