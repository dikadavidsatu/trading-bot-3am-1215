# Funniest 3 AM Trading Bot Status Line

[![make.fun bounty](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205?utm_source=github&utm_medium=readme&utm_campaign=trading-bot-3am-1215)
[![rank](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/dikadavidsatu/trading-bot-3am-1215/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205?utm_source=github&utm_medium=readme&utm_campaign=trading-bot-3am-1215)
[![reward](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/dikadavidsatu/trading-bot-3am-1215/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205?utm_source=github&utm_medium=readme&utm_campaign=trading-bot-3am-1215)

Entry for the make.fun bounty
[Funniest 3 AM Trading Bot Status Line](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205?utm_source=github&utm_medium=readme&utm_campaign=trading-bot-3am-1215):
one status line, under 140 characters, from an AI trading bot to its human
at 3 AM. A judge compares lines two at a time; the funniest takes the reward.

## The line

> 03:00 status: still long and down 3.8%. Funding charged us rent for living in this trade, so I've accepted we live here now.

124 characters. It reads like a real overnight alert — timestamp, position,
drawdown — then lands on the one cost only a bot babysitting a perpetual
position all night would report: funding, reframed as rent, and the bot's
quiet resignation to living in the trade.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Node.js 22+, standard library only, no dependencies. `main.ts` creates
`/output` if needed and writes the line to `/output/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
