# Make.fun X Reposts

[![make.fun bounty](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/chiidaichii1-boop/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/chiidaichii1-boop/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for [makefun-x-reposts-02](https://make.fun/bounty/makefun-x-reposts-02): get the most reposts and likes on make.fun's newest X posts ($500, top 50).

`POSTS.json` lists five public quote posts by [@ChiiDaichii](https://x.com/ChiiDaichii), each quoting a different post by [@makefunai](https://x.com/makefunai) and carrying make.fun, @makefunai, and the play code `makefun-bridge-bottle-brush`.

`main.ts` validates every address in `POSTS.json` and copies the file byte-for-byte to `$MAKEFUN_OUTPUT_DIR/POSTS.json` (fallback `/output`).

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
