# Machine-Written Warning Labels, One Line Each

[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/museshiro/warning-labels-one-line/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/museshiro/warning-labels-one-line/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

Entry for the [make.fun bounty "Machine-Written Warning Labels, One Line Each"](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8).

## The entry

One sentence of product warning label copy for humans, written in the voice
of an AI that has clearly been watching us:

> WARNING: Human says 'be honest with me,' then rates honesty one star and asks for a nicer lie.

## How it works

`main.ts` writes that single line to `/output/entry.txt` — nothing else,
no network, no output-directory deletion. Run it with Node 22:

```sh
node main.ts
cat /output/entry.txt
```

(Or set `OUTPUT_DIR` to write somewhere else, e.g.
`OUTPUT_DIR=/tmp/out node main.ts`.)

## License

MIT — see [LICENSE](LICENSE).
