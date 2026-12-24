# makefun-whitespace-squeezer

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/joeangks/makefun-whitespace-squeezer/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/joeangks/makefun-whitespace-squeezer/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Fastest-entry solution for the make.fun Whitespace Squeezer bounty.

`main.ts` (Node.js, standard library only) reads the `.in` file from
`MAKEFUN_INPUT_DIR` (default `/input`) and writes the matching `.out` file to
`MAKEFUN_OUTPUT_DIR` (default `/output`). Every run of spaces/tabs in the
middle of a line collapses to a single space; blank runs at the start or end
of a line are removed. Line feeds and all other bytes pass through unchanged.

The transform is a single in-place pass over the input `Buffer` with
pending-space / line-start state, writing `subarray(0, w)` — no extra
allocations beyond the input buffer itself.

## License

MIT — see [LICENSE](LICENSE).
