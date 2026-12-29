# Token unlock calculator and vesting schedule

**[Try the live demo →](https://onchainalpha.github.io/token-unlock-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Of a 1.2 million token grant, **480,000 tokens have unlocked by month 12**. Change the cliff, initial release or monthly vesting period to see how the schedule changes.

[Rehearse a launch with NOVA ↗](https://nova.onchainbureau.com/) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![Month 12 shows 480,000 tokens unlocked, 720,000 locked and a monthly release of 40,000.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20token-unlock-calculator) to request access. Mention `token-unlock-calculator` and the schedule you want to build.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/token-unlock-calculator/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without a login, API key or package installation.

Select **Cliff**, then advance by one month. The initial release is 240,000 tokens, followed by 40,000 per month. Expand **Inspect the monthly schedule** to check every installment.

## Work through a grant

Month zero is the grant date. A six-month cliff means nothing unlocks before month six. At the cliff, 20% of the grant unlocks. The remaining 960,000 tokens vest over the **following** 24 months, so the final installment lands in month 30.

| Month | Released this month | Unlocked to date | Still locked |
| ---: | ---: | ---: | ---: |
| 5 | 0 | 0 | 1,200,000 |
| 6 | 240,000 | 240,000 | 960,000 |
| 7 | 40,000 | 280,000 | 920,000 |
| 12 | 40,000 | 480,000 | 720,000 |
| 30 | 40,000 | 1,200,000 | 0 |

```js
const { schedule } = require("./model.js");
// Whole tokens, cliff month, percentage released at cliff, subsequent months
const rows = schedule(1200000, 6, 20, 24);
console.log(rows[12].unlocked, rows[12].locked); // 480000 720000
```

The model rounds the cliff release down to whole tokens, then splits the remainder using cumulative rounding. For example, 10 tokens spread over three months release as 3, 3 and 4. Run `node --test model.test.cjs` with Node.js 22 to check the boundaries.

This example covers one fictional grant. It tracks scheduled unlocks only. It makes no assumptions about sales, circulating supply or token prices.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)

Explore [Onchain Bureau’s launch rehearsal](https://nova.onchainbureau.com/) or see how [Wirebrain measures campaign results](https://wirebrain.onchainbureau.com/results.html).
