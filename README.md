# Log Secret Redactor

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/Chi1111111/makefun-log-redactor-1220/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/Chi1111111/makefun-log-redactor-1220/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Sanitises raw log text with three ordered replacements.
API tokens become [KEY] before anything else runs.
Email addresses then become [EMAIL].
Sixteen-digit card sequences finally become [CARD].
Every other character passes through untouched.
Input comes from /input files when present, else stdin.
Output mirrors that choice byte for byte.
The order matters when a token could look like an address.
Each pattern is compiled once and reused for every file.
Sorting the input names keeps multi-file runs deterministic.

## Running it

```sh
node main.mjs < sample.txt
```

## Licence

Released under the MIT licence; see the LICENSE file.
