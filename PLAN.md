# Scam Radar — execution plan to submission

**Deadline:** Jan 15, 2027, 11:59 PM PST (= Jan 16, 2027, 15:59 Beijing)
**Target submit date:** Jan 12, 2027 (4 days of buffer)
**Category:** #social-good · **Prize:** $15,000 champion / $5,000 runner-up

## Critical path (in order)

1. **Eligibility check** — read the full official Rules (excluded countries
   list) in a live browser. The text fetch of the rules page did not return
   the exclusion list; China eligibility is UNVERIFIED and is the biggest
   risk. Do this first, before build weeks. If China is excluded, stop and
   re-plan (other hackathons from the Dec 8 report do not exclude China).
2. **AWS account** — Zoe registers an AWS account (needs a credit card on
   file; free tier covers the app; expected cost $0/mo). No one else can do
   this step.
3. **GitHub repo** — create `tiffanyke22/scam-radar` on GitHub, push this
   skeleton, connect it to Amplify.
4. **Amplify skill** — install the Amplify skill in the AWS Agent Toolkit
   (VS Code), use it for the build, keep proof (screenshot / log).

## Week 1 — Dec 8–14 (this week)

| # | Task | Owner | Needs |
|---|------|-------|-------|
| 1 | Confirm China eligibility in live browser | Main agent (browser) | — |
| 2 | Zoe: create AWS account + card on file | Zoe | Credit card, phone verification |
| 3 | Zoe: create Builder Center profile | Zoe | AWS account |
| 4 | Create GitHub repo `tiffanyke22/scam-radar`, push skeleton | Main agent (browser) | GitHub login (have it) |
| 5 | Install Amplify skill in Agent Toolkit | Agent | AWS account, VS Code |
| 6 | Draft demo video script (30-sec pitch) | Agent | — |

## Week 2 — Dec 15–21

| # | Task | Owner | Needs |
|---|------|-------|-------|
| 1 | Deploy to Amplify, verify public URL on mobile + desktop | Agent | AWS account, GitHub repo |
| 2 | Wire live market data (free-tier public API) into Market Minute card; keep sample fallback | Agent | Free API key if required |
| 3 | Polish UI: responsive check, error states, loading states | Agent | — |
| 4 | Record demo video draft (< 3 min) | Agent | Deployed URL |
| 5 | Optional: wire Gen 2 backend for pattern board (only if time allows) | Agent | AWS account |

## Week 3 — Dec 22–31

| # | Task | Owner | Needs |
|---|------|-------|-------|
| 1 | Final article (500+ words) from ARTICLE-DRAFT.md with real screenshots + URL | Agent | Deployed URL |
| 2 | Final demo video (< 3 min), re-record if needed | Agent | Deployed URL |
| 3 | End-to-end test: fresh clone → npm install → build → public URL loads | Agent | — |
| 4 | Submit to Builder Center with #social-good tag (aim Dec 30) | Agent | All deliverables |

## Week 4 — Jan 1–16 (buffer)

| # | Task | Owner | Needs |
|---|------|-------|-------|
| 1 | Fix anything judges/early testers flag; re-deploy | Agent | — |
| 2 | Final submission check before Jan 15, 23:59 PST | Agent | — |
| 3 | If finalist (announced week of Jan 25): one week of revisions per judge feedback | Agent + Zoe | — |

## Deliverables checklist (from the official rules)

- [ ] Amplify skill installed in AWS Agent Toolkit + proof of use
- [ ] Web app deployed on Amplify free tier, live at a public URL
- [ ] GitHub repo with code + README
- [ ] Demo video under 3 minutes
- [ ] Article 500+ words (overview, problem, aha moment, tip/resource,
      lessons, cost)
- [ ] Category tag #social-good on the Builder Center project
- [ ] Original work, not published before

## Risks

- **China eligibility UNVERIFIED** — the full exclusion list was not
  readable by text fetch. Verify in a live browser before Week 2.
- **AWS account needs Zoe's card** — the one step nobody can do for her.
- **Live market data** — free APIs can be flaky; the app must degrade to
  the sample card, never to a blank page or invented numbers.
- **Prize payout** — winners complete tax forms (W-8BEN for non-US);
  payout mechanics for a China resident are unconfirmed even if entry is
  allowed.
