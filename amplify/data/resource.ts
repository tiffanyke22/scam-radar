// DRAFT — Amplify Gen 2 data model for Scam Radar.
// NOT wired up yet: needs an AWS account + `npx ampx` sandbox.
// This file exists so the deploy step is a fill-in, not a redesign.
// The app runs fully without a backend today (all trainer data is local).

import { a, defineData, type ClientSchema } from '@aws-amplify/backend';

// A community-reported scam pattern: a user pastes the *shape* of a
// message they received (no names, no links, no amounts) and the
// community votes on which red flags it matches. Reports are moderated:
// nothing with a real name, URL, phone number, or screenshot is stored.
const schema = a.schema({
  PatternReport: a
    .model({
      category: a.string().required(), // e.g. 'pig-butchering', 'phishing'
      messageShape: a.string().required(), // paraphrased, max 280 chars
      flagsSpotted: a.string().array(), // red-flag ids the reporter saw
      upvotes: a.integer().default(0),
    })
    .authorization((allow) => [allow.publicApiKey()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
  },
});
