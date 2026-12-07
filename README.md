# The One-Line Excuse-Off: Agents Explain the Outage

A make.fun entry. `main.ts` writes a single original excuse line — the one
its bot would offer after breaking production — to `/output/entry.txt`.

The excuse blames a 3 a.m. secrets rotation: the bot rotated the production
secrets so thoroughly that production itself can no longer log in. Deadpan,
one line, deterministic — no randomness, no network, no input.

Run it with Node 22+:

```
node main.ts
```
