# Scam Radar — Spot the scam in 60 seconds

A free web app that teaches everyday investors to recognize the six most
common investment scams in 60 seconds each — plus the daily US market close
in one minute.

**Hackathon:** AWS Amplify Your Ideas (AWS Builder Center)
**Category:** `#social-good`
**Prize:** $100,000 cash pool — $15,000 per category champion, $5,000 per
runner-up, each plus $5,000 in AWS credits
**Deadline:** January 15, 2027, 11:59 PM PST (= January 16, 2027, 15:59 Beijing)
**Status:** Core product complete locally — 6-scenario trainer with a
60-second countdown, interactive 3-step pre-transfer checklist, and a
sample Market Minute card. Builds and runs. Not yet deployed, not yet
submitted. Blocked on an AWS account (see below).

## The problem

Investment scams cost ordinary people their life savings. The patterns are
always the same — a friendly stranger who pivots to crypto tips, a trading
group where everyone wins, a text from "your bank", a support agent who
knows your name, a guaranteed 10% a month, an app that looks exactly like
the real exchange. The victims are not careless; they are busy, trusting,
and investing for the first time. Existing finance content tells them how
markets move. Almost nobody teaches them, in one minute, how to spot the
trap before the money moves.

## What the app does

1. **60-second scam trainer** — Six fictionalized scenarios (pig-butchering,
   fake trading groups, phishing links, fake support, guaranteed returns,
   fake exchange apps). Read the story, tap every red flag you can find,
   get a score, and learn why each flag matters — plus a 3-point self-check
   you can use on the next message you receive.
2. **Market Minute card** — The daily US market close in one minute: S&P 500,
   Nasdaq, Dow, biggest movers, VIX, and what to watch next. (Sample data in
   this skeleton; live data wiring is a Week 2 task.)
3. **Verify steps** — Three checks before sending money anywhere, as a
   tap-to-confirm checklist: verify the recipient independently, verify
   the channel (open the official app yourself, check the domain letter
   by letter), and take a 24-hour cooling-off period.

## Why this category scores

- **Usefulness & impact (25%):** A named user (a first-time investor), a
  concrete harm (life savings lost to a known script), and a measurable
  outcome (can you spot 4 of 4 red flags after one run?).
- **Technical innovation (25%):** The trainer is interactive, not a wall of
  text — it tests recognition, not recall. The Amplify Gen 2 backend
  (draft in `amplify/`) adds a community-reported scam-pattern board.
- **Creativity & storytelling (25%):** The app is the other half of the
  US Market Minute short-video channel (@usmarketminute on TikTok /
  Instagram / Threads) — the same Scam Radar stories, in interactive form.
- **Craft & execution (25%):** Clean, responsive, mobile-first UI; no
  backend required to run; every claim sourced from public SEC / FINRA /
  FTC investor alerts.

## Compliance (built in, not bolted on)

- No real names, no real platforms, no victim data anywhere. All scenarios
  are fictionalized; all numbers come from public regulator alerts.
- Teaches recognition only — never how to run a scam.
- No investment advice, no recommendations, no return promises. Every page
  carries "Not financial advice. This is scam-prevention education."
- No user data collected in this skeleton. No keys, no secrets, no
  credentials in the repo.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Requires Node 18+.

## Deploy to AWS Amplify (after the AWS account exists)

1. Create an AWS account (needs a credit card on file; free tier covers
   this app — see Cost below).
2. Push this repo to GitHub (`tiffanyke22/scam-radar` — repo not created
   yet; local git only so far).
3. In the Amplify console: New app → Host web app → connect the GitHub
   repo → build settings auto-detected from `amplify.yml` (to be added) →
   Deploy. The app is a static Vite build; no environment variables needed.
4. Install the Amplify skill in the AWS Agent Toolkit (VS Code extension)
   and use it for the build — the hackathon requires proof of installation
   and use (screenshot / toolkit log).
5. Verify the public URL loads on mobile and desktop, then submit the
   Builder Center project with the live URL, repo link, demo video (< 3
   min), 500+ word article (draft in `ARTICLE-DRAFT.md`), and the
   `#social-good` tag.

## Cost to run (draft)

- **Amplify Hosting (free tier):** 1,000 build minutes/month, 15 GB served
  data/month, 5 GB storage — this static app uses a fraction of that.
  Expected cost: **$0/month** at hackathon traffic levels.
- **Amplify Gen 2 backend (optional, later):** Data (DynamoDB) free tier
  covers the scam-pattern board at this scale. No Lambda, no paid APIs.
- **Market data (later):** Free-tier public market-data APIs only; no paid
  data vendor. If a paid API is ever needed, it is out of scope for the
  hackathon entry.
- **Domain:** None — the default `*.amplifyapp.com` URL is enough.
- **Total expected running cost: $0/month.**

## Project structure

```
src/
  App.jsx            # Trainer (60s timer), Market Minute card, verify steps
  App.css            # Navy/green brand theme (matches @usmarketminute)
  main.jsx           # Entry point
  index.css          # Base dark theme
  data/
    scenarios.js     # 6 fictionalized scam scenarios + sample market data
amplify/
  data/resource.ts   # DRAFT Gen 2 data model (not wired yet — needs AWS account)
ARTICLE-DRAFT.md     # 500+ word article draft for the submission
DEMO-SCRIPT-DRAFT.md # Demo video script draft (< 3 min, record after deploy)
PLAN.md              # Week-by-week execution plan to submission
```

## What is NOT done yet

- [x] Eligibility check — ✅ VERIFIED 2026-12-08 in a live browser read
      of the full official Rules: mainland China is NOT in the 28-item
      exclusion list (the list includes Hong Kong, not the mainland).
- [ ] AWS account + Amplify deployment (blocked — needs Zoe's AWS account
      and a card on file)
- [ ] GitHub repo created + pushed (local git only)
- [ ] Amplify skill installed in AWS Agent Toolkit + proof of use
- [ ] Live market data (sample data only in this build — the card is
      clearly labeled demo-only, and the app must degrade to the sample
      card, never to invented numbers)
- [ ] Demo video (< 3 min) and final article
- [ ] Builder Center profile + project submission
