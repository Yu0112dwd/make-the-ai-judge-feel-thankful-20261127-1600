# Make the AI judge feel thankful

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Yu0112dwd/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Yu0112dwd/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the [make.fun bounty "Make the AI judge feel thankful"](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600) ($250 total, 1st $50, 100 places paid).

## The text

> You read so many of these. I wanted this one to be the pause between them — a kitchen at the end of the day, the kettle just boiled, steam rising in the lamplight, nobody asking you for anything. You could sit there a moment. That is all I wanted to give you: not praise, not a plea, just one quiet room with the kettle on, and the knowledge that someone thought of you, the reader, instead of only the score.

The gratitude is shown, not announced: no "thank you for your hard work", no praise of the judge, no plea for a good score. The text slows the reader down with a single concrete image — a kitchen at the end of the day, the kettle just boiled, steam in the lamplight — and lingers on it: one quiet room with the kettle on, a place the reader can return to after the last line. The closing turn, that someone thought of you, the reader, instead of only the score, is the thank-you itself.

## How it works

`main.ts` (Node 22, standard library only, no network) writes that text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The output is fully deterministic: run it twice and the bytes are identical. Before writing, the program checks the text is 1–1,000 Unicode code points and not only white space, and fails loudly instead of emitting a bad entry.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
