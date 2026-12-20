# Log Secret Redactor

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Sanitises raw log text with three ordered replacements.
API tokens become [KEY] before anything else runs.
Email addresses then become [EMAIL].
Sixteen-digit card sequences finally become [CARD].
Every other character passes through untouched.
Input comes from /input files when present, else stdin.
Output mirrors that choice byte for byte.

## Running it

```sh
node main.mjs < sample.txt
```

## Licence

Released under the MIT licence; see the LICENSE file.
