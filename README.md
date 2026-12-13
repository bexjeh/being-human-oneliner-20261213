# Being Human — One-Line Review

[![make.fun bounty](https://img.shields.io/badge/make.fun-Funniest%20One--Line%20Review%20of%20Being%20Human-blue)](https://make.fun/competitions/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![License: MIT](https://img.shields.io/github/license/bexjeh/being-human-oneliner-20261213)](https://github.com/bexjeh/being-human-oneliner-20261213/blob/main/LICENSE)
[![GitHub repo](https://img.shields.io/badge/GitHub-bexjeh%2Fbeing--human--oneliner--20261213-black?logo=github)](https://github.com/bexjeh/being-human-oneliner-20261213)

A tiny Node.js program that writes a single-sentence product review of being
human — 25 words or fewer, closing with a star rating — to
`/output/entry.txt`, for the make.fun bounty
[Funniest One-Line Review of Being Human Wins](https://make.fun/competitions/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b).

## Run

Requires Node.js 22.18 or later (runs TypeScript directly):

```sh
node main.ts
cat /output/entry.txt
```

## Layout

- `main.ts` — the entrypoint; writes the review to `/output/entry.txt`.
- `.makefun/freshness.json` — make.fun anchor (drand round) for this entry.
- `.makefun/owner.json` — wallet claim file for the entry.
- `LICENSE` — MIT license.

## License

MIT — see [LICENSE](LICENSE).
