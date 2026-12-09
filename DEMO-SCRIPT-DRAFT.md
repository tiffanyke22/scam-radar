# Scam Radar — demo video script (draft)

**Drafted:** 2026-12-09 (Week 1, PLAN task 6)
**Status:** Draft only — record after the app is deployed to Amplify, so the
video shows the real public URL, not localhost.
**Rules (from official submission checklist):** demo video under 3 minutes;
show the deployed app, the GitHub repo, and the Amplify skill proof.

## 30-second pitch (for the video opening)

> "Every day, someone loses their life savings to a message that looked
> friendly. Scam Radar is a free web app that trains you to spot the trap
> in 60 seconds. Six real-world scripts — the crypto 'friend', the trading
> group where everyone wins, the text from 'your bank', the fake support
> agent, guaranteed 10% a month, and the fake exchange app. You read the
> story, tap every red flag, and get your score — plus a three-point check
> to run before you ever send money. And the daily market close, in one
> minute, on the same page. Built on AWS Amplify. Free to use, free to
> learn from."

## Full demo outline (under 3 minutes)

| Time | Shot | Script / action |
|---|---|---|
| 0:00–0:30 | App home, live URL visible | 30-sec pitch above, over the trainer landing screen |
| 0:30–1:20 | Scenario 1: "The 'friend' who trades crypto" | Play one round live: read the hook ("She met him on a dating app. Three months later, her life savings were gone."), tap the red flags, show the score and the "why it matters" explainer |
| 1:20–1:50 | Scenario tabs + checklist | Flip through the other five scenario titles; open the 3-point pre-payment checklist |
| 1:50–2:20 | Market Minute card | Show the daily close card (S&P 500 / Nasdaq / Dow, biggest movers) — note on screen if sample data is still in use |
| 2:20–2:50 | Proof of build | GitHub repo `tiffanyke22/scam-radar` (README + code), Amplify deploy + public URL, Amplify skill usage proof |
| 2:50–3:00 | Close | "Spot the scam in 60 seconds. Scam Radar — #social-good." + URL on screen |

## Notes

- All six scenarios are fictionalized; no real names, platforms, or victim
  data — say so on screen, it is part of the compliance story.
- No investment advice, no return promises, no "buy/sell" language anywhere.
- Numbers in the Market Minute card must be the real close for the day the
  video is recorded, verified against two sources — never reuse sample data
  in the final cut.
- Source for scenario titles/hooks: `src/data/scenarios.js` (6 scenarios).
- Source for the app: `README.md` (60-second trainer + Market Minute card +
  3-point verify steps); submission checklist in `PLAN.md`.
