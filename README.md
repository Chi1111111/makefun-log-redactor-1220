# Log Secret Redactor

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/Chi1111111/makefun-log-redactor-1220/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/Chi1111111/makefun-log-redactor-1220/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Logs are handy right up until somebody pastes one into a ticket with a
live credential still inside it. This little Node program takes that
risk out of the copy-paste: it sweeps the text three times, in a fixed
order, and swaps anything sensitive for a neutral placeholder.

Prefixed API tokens (`sk_`, `pk_` or `mfk_` followed by a long tail)
are masked first and shown as `[KEY]`. Email addresses come next and
become `[EMAIL]`. Last, sixteen-digit card numbers — whether written
as a single run or grouped in fours with hyphens or spaces — turn into
`[CARD]`. Running the passes in that sequence means a value claimed by
an earlier rule cannot be reinterpreted by a later one. Everything
else, including punctuation, spacing and line breaks, is left exactly
as it was, so the cleaned log still reads like the original.

When `/input` contains `.in` files, each one is cleaned into a
matching `.out` file in `/output`. With no batch files present, the
program instead reads stdin and writes the result to stdout, which
makes it easy to drop into a shell pipeline.

## Run

No dependencies to install — the program only uses Node's built-in
modules, so it runs anywhere a current Node release is available:

```sh
node main.mjs < sample.txt
```

For example, `user=alice@example.com token=sk_abcdefghijklmnop card=4532-1111-2222-3333 ok=200`
comes back as `user=[EMAIL] token=[KEY] card=[CARD] ok=200`.

## Licence

MIT — see the LICENSE file for the full text.
