# Scam Radar — article draft (for the AWS Amplify Your Ideas submission)

> Draft only. Final version to be written after the app is deployed, with
> real screenshots and the real public URL. Target: 500+ words. Required
> sections: overview, why it matters / problem solved, "aha" moment, a tip
> or community resource, what I learned / would do differently, what the app
> costs to run.

---

## Overview

Scam Radar is a free web app that teaches everyday investors to recognize
the six most common investment scams in 60 seconds each. You read a short,
fictionalized story — a friendly stranger who pivots to crypto tips, a
trading group where everyone wins, a text from "your bank" — tap every red
flag you can find, and get a score plus the explanation behind each flag.
A daily Market Minute card adds the US market close in one minute, so the
same visit that teaches you to spot a scam also tells you what the market
did today. It runs as a static web app on the AWS Amplify free tier, in the
#social-good category.

## Why it matters: the problem it solves

Investment scams do not target careless people. They target busy people,
trusting people, and people investing for the first time — and the scripts
never change. A stranger builds trust, then mentions an uncle at a crypto
fund. A group chat fills with screenshots of wins and a countdown to join.
A text threatens to lock your bank account unless you verify now. The
losses are not small numbers on a chart; they are life savings, gone in an
afternoon, and the shame keeps victims quiet.

I make a daily market-close video channel, US Market Minute, and I kept
seeing the same gap: finance content tells people how markets move, and
almost nobody tells them, in one minute, how to spot the trap before the
money moves. Eleven of the biggest finance accounts I studied had no fixed
anti-scam series at all. So I built the missing half of the channel as an
app: the same Scam Radar stories, in a form you can practice instead of
just watch.

## The "aha" moment

The aha moment came while writing the trainer's scoring. My first version
scored only the flags you found. Then I realized the more important lesson
is the opposite: the innocent-looking lines. A scammer who "offers to walk
you through every step" sounds helpful. A small $500 first deposit sounds
safe. Those are the lines people excuse — and they are the ones that keep
victims inside the fake platform. So the trainer now scores both: flags you
caught, and innocent lines you wrongly flagged. Teaching people what is
*not* a red flag turns out to matter as much as teaching what is.

## A tip that helped

The Amplify skill in the AWS Agent Toolkit changed how I built this. [TO BE
COMPLETED AFTER USE: one concrete thing the skill did — e.g., generating the
amplify.yml build spec / scaffolding the Gen 2 data model / wiring the
deploy — plus the exact step a reader can copy.] The community resource
that saved the most time was the Amplify docs' Vite deployment guide and
the Builder Center examples of past winning entries, which showed how much
weight the article and demo video carry — half the score is impact and
storytelling, not code.

## What I learned, and what I would do differently

I learned that a static site can be a real product when the interaction is
the product: no backend, no login, no database, and the trainer still
teaches something a video cannot — recognition under pressure. What I
would do differently: start the demo video on day one instead of last. The
video forces you to explain the idea in 30 seconds, and every time I
could not explain a feature in one sentence, that feature did not belong
in the app. Next time, the video script comes before the second feature,
not after the last one.

## What the app costs to run

$0 a month. Amplify Hosting's free tier (1,000 build minutes, 15 GB served
data, 5 GB storage) covers a static Vite app many times over at hackathon
traffic levels. The optional Gen 2 data backend for the community-reported
scam-pattern board sits inside the free tier as well. No paid APIs, no
domain, no environment variables, no secrets to manage.
