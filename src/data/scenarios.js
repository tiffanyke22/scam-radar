// Scam scenarios for the trainer.
// Every scenario is fictionalized: no real names, no real platforms, no real
// victim data. Red-flag explanations teach recognition only — never how to
// run a scam. Content matches the Scam Radar series in the US Market Minute
// playbook (kill the pig-butchering script, fake trading groups, phishing,
// fake support, guaranteed returns, fake exchange apps).

export const SCENARIOS = [
  {
    id: 'pig-butchering',
    title: 'The "friend" who trades crypto',
    category: 'Pig-Butchering',
    hook: 'She met him on a dating app. Three months later, her life savings were gone.',
    story: [
      { from: 'Alex', text: 'Hey! Really enjoying chatting with you. By the way, my uncle works at a crypto fund — I made $8,000 last month just following his tips.' },
      { from: 'Alex', text: 'You should try it, just $500 to start. I can walk you through every step. We can grow together.' },
      { from: 'Alex', text: 'Look, the platform already shows your profit! To withdraw, you just need to pay a 20% tax deposit first. Then it is all yours.' },
    ],
    options: [
      { text: 'A new online friend suddenly steers the chat toward investing', isFlag: true, why: 'Scammers build trust first, then pivot to money. A stranger who turns friendly chat into investment advice is following a script.' },
      { text: 'Only wins are shown — never a loss', isFlag: true, why: 'Real investing has losing days. A feed of pure profit is staged, often with screenshots from a fake platform.' },
      { text: 'You must pay a fee or "tax" before you can withdraw your own money', isFlag: true, why: 'This is the kill step. Legitimate platforms deduct fees from your balance; they never ask you to send more money to unlock a withdrawal.' },
      { text: 'He offers to walk you through every step', isFlag: true, why: 'Hand-holding keeps you inside their fake platform and stops you from asking anyone else. Real advisors do not need to control your clicks.' },
      { text: 'He mentions his uncle works at a fund', isFlag: false, why: 'Name-dropping alone is not proof of a scam — but it is not proof of anything either. Verify the person and the platform independently, never through links they send.' },
      { text: 'The starting amount is small, only $500', isFlag: false, why: 'A small first deposit is the hook, not the crime. The amount is designed to feel safe so the bigger deposits follow.' },
    ],
    checklist: [
      'If an online friend suddenly talks investing, pause.',
      'If they only ever show profits, walk away.',
      'If a withdrawal needs an upfront payment, it is a scam.',
    ],
  },
  {
    id: 'fake-trading-group',
    title: 'The trading group where everyone wins',
    category: 'Fake Trading Group',
    hook: 'Everyone in that trading group is making money. That is exactly the problem.',
    story: [
      { from: 'Group admin', text: 'Welcome! Our members made 30–60% last month. Here are today’s screenshots from our top students.' },
      { from: 'Member A', text: 'Just made $2,400 following the teacher’s call. Easiest money ever!' },
      { from: 'Member B', text: 'I was skeptical too, but after my first $500 win I went all in. Thank you teacher!' },
      { from: 'Group admin', text: 'Only 5 VIP spots left today. $299 to join, and the teacher will call your trades live. After today the price doubles.' },
    ],
    options: [
      { text: 'Every member in the group claims to win, nobody ever loses', isFlag: true, why: 'In a real trading room, people lose. A group with zero losers is staffed with shills posting staged wins.' },
      { text: 'A countdown / limited-spot offer pressures you to pay now', isFlag: true, why: 'Urgency is there to stop you from checking the teacher, the platform, or the registration. Legitimate education does not expire in hours.' },
      { text: 'The teacher charges a fee AND tells you which platform to open an account on', isFlag: true, why: 'That combination is the classic affiliate trap: the "teacher" is paid by the platform for every deposit you make.' },
      { text: 'Wins are shown as screenshots, not verifiable records', isFlag: true, why: 'Screenshots are trivially faked. Ask for a verifiable track record — and check whether the platform is registered with the SEC or FINRA.' },
      { text: 'The group is free to join at first', isFlag: false, why: 'Free entry is the funnel, not the fraud. The test is what happens when money is asked for.' },
      { text: 'Members thank the teacher by name', isFlag: false, why: 'Gratitude posts are easy to stage. Judge the setup — guaranteed wins, secret platform, upfront fee — not the tone of the chat.' },
    ],
    checklist: [
      'Do the "students" ever lose money? If not, they are actors.',
      'Does the teacher get paid to send you to a specific platform?',
      'Is the platform registered with the SEC / FINRA? Check it yourself.',
    ],
  },
  {
    id: 'phishing',
    title: 'The text from "your bank"',
    category: 'Phishing Link',
    hook: "That text from your bank? It wasn't from your bank.",
    story: [
      { from: 'SMS — Bank Alert', text: 'ALERT: Unusual login detected on your account. Verify now or your account will be locked: bit.ly/bank-secure-login' },
      { from: 'You', text: 'I clicked it. It looked exactly like my bank’s login page. It asked for my password and the code from my authenticator app.' },
      { from: 'SMS — Bank Alert', text: 'Thank you. Your account is now secure. No further action needed.' },
    ],
    options: [
      { text: 'The message creates urgency: verify now or get locked out', isFlag: true, why: 'Fear makes people click before they think. Real banks do not threaten lockout by text with a countdown.' },
      { text: 'The link is a shortened URL, not the bank’s own domain', isFlag: true, why: 'Short links hide the real destination. Always open your bank’s app yourself instead of tapping a link in a message.' },
      { text: 'The fake page asked for your password AND your authenticator code', isFlag: true, why: 'A password plus a one-time code is everything needed to take over the account. No real bank asks for both on a page reached from a text.' },
      { text: 'The sender ID says "Bank Alert"', isFlag: false, why: 'Sender names are easy to spoof. The name on the message proves nothing — the domain and the channel are what matter.' },
      { text: 'The message arrived as a text, not an email', isFlag: false, why: 'Scams arrive by text, email, call and DM. The channel does not make it real; the request does.' },
      { text: 'It says "no further action needed" after you submit', isFlag: true, why: 'That line is meant to stop you from calling the bank. If you ever entered credentials from a link, call your bank immediately.' },
    ],
    checklist: [
      'Never tap links in texts — open the official app instead.',
      'Check the sender domain letter by letter.',
      'Anyone asking for your password or code is a scam.',
    ],
  },
  {
    id: 'fake-support',
    title: 'The "support agent" who knew everything',
    category: 'Fake Support',
    hook: "The 'support agent' on the phone knew your name, your account, everything. He still wasn't real.",
    story: [
      { from: 'Caller', text: 'Hello, this is support from your exchange. We detected suspicious activity. I can see your name, your account number, and your last login. To protect your funds we need to move them to a secure wallet.' },
      { from: 'Caller', text: 'Please download this remote-access app so I can help you, and send the funds to the secure address I will give you.' },
      { from: 'Caller', text: 'Do not tell anyone about this call — the fraud team is investigating and secrecy protects your case.' },
    ],
    options: [
      { text: 'They ask you to move money to a "secure account"', isFlag: true, why: 'There is no such thing as a secure holding account run by support. Real support never asks you to send funds anywhere.' },
      { text: 'They ask you to install remote-access software', isFlag: true, why: 'Remote access hands them your screen, your files and your logged-in sessions. No support call should ever start with an install.' },
      { text: 'They demand secrecy — "don’t tell anyone"', isFlag: true, why: 'Secrecy cuts off the one thing that would save you: a second opinion. Real fraud teams want you to verify, not to stay quiet.' },
      { text: 'They knew your name and account details', isFlag: false, why: 'Personal details leak in data breaches every day. Knowing your name proves nothing about who is calling.' },
      { text: 'They called you, instead of you calling them', isFlag: true, why: 'Outbound "fraud" calls are a classic opener. Hang up and call back on the number printed on the official site or app.' },
      { text: 'They spoke politely and professionally', isFlag: false, why: 'Scam call centers train for politeness. Manners are not a credential.' },
    ],
    checklist: [
      'Real support never asks you to move money to a "safe account".',
      'Hang up, then call back on the official number.',
      'Never install software a caller tells you to install.',
    ],
  },
  {
    id: 'guaranteed-returns',
    title: 'Guaranteed 10% a month',
    category: 'Guaranteed Returns',
    hook: "Guaranteed 10% a month. If that were real, why would they need your money?",
    story: [
      { from: 'Ad', text: 'GUARANTEED 10% monthly returns. Zero risk. Our AI trades while you sleep. Join 50,000 happy investors.' },
      { from: 'Advisor', text: 'Your first month is already up 10%. Reinvest now and the compounding doubles your money in 8 months. Early members are withdrawing every week.' },
      { from: 'Advisor', text: 'To keep your VIP rate, top up before Friday. The fund closes to new members after that.' },
    ],
    options: [
      { text: 'The word "guaranteed" next to a return figure', isFlag: true, why: 'Legitimate investing never guarantees returns. The word itself is the red flag — regulators say so in plain language.' },
      { text: 'Returns far above treasury yields with "zero risk"', isFlag: true, why: 'Risk and return move together. High return with no risk does not exist; the gap is where the fraud lives.' },
      { text: 'Early members are paid from new members’ deposits', isFlag: true, why: 'That is a Ponzi structure: payouts come from new money, not from trading. It works until the new money stops — then it collapses overnight.' },
      { text: 'A deadline to top up or lose your rate', isFlag: true, why: 'Artificial deadlines exist to stop you from doing the one thing that matters: asking where the money actually comes from.' },
      { text: 'It uses AI trading', isFlag: false, why: '"AI" is a marketing word here, not evidence. Real funds publish audited results and registration — ask for those, not for buzzwords.' },
      { text: '50,000 happy investors', isFlag: false, why: 'Headcounts in ads are unverifiable. Count the red flags, not the claimed crowd.' },
    ],
    checklist: [
      '"Guaranteed returns" is itself the red flag.',
      'Ask where the money comes from — high returns need an answer.',
      'If monthly returns beat treasuries many times over, walk away.',
    ],
  },
  {
    id: 'fake-exchange-app',
    title: 'The app that looked exactly like the real one',
    category: 'Fake Exchange App',
    hook: 'The app looked exactly like a real exchange. The money went in. It never came out.',
    story: [
      { from: 'Support DM', text: 'Hi! Your account needs the new version of our app. Download it here — the App Store version is outdated this week.' },
      { from: 'You', text: 'Installed it. Same logo, same colors, same login screen. My deposit showed up right away, and my balance even went up.' },
      { from: 'You', text: 'When I tried to withdraw, it said "system maintenance". Then support stopped replying.' },
    ],
    options: [
      { text: 'The download link came from a DM, not the official store', isFlag: true, why: 'Sideloaded apps bypass store review entirely. Only download from the official App Store / Google Play listing.' },
      { text: 'Deposits show up instantly but withdrawals never work', isFlag: true, why: 'A fake app only needs to display numbers. Deposits in, nothing out is the whole business model.' },
      { text: 'Support goes silent the moment you ask to withdraw', isFlag: true, why: 'Real support gets busiest at withdrawal time. Silence at exactly that moment is the tell.' },
      { text: 'The app looks identical to the real one', isFlag: false, why: 'Logos and layouts are trivial to copy. Check the developer name on the store listing — that is much harder to fake.' },
      { text: 'Your balance went up after depositing', isFlag: false, why: 'Numbers on a screen are not money. The only test that matters is a small withdrawal that actually lands in your bank.' },
      { text: 'They said the store version is outdated this week', isFlag: true, why: 'Urgency plus an off-store link is the delivery mechanism for the fake app. Real exchanges never route you around the store.' },
    ],
    checklist: [
      'Only download from the official app store.',
      'Check the developer name on the listing.',
      'Test with a small withdrawal — if it never lands, stop and report it.',
    ],
  },
];

export const MARKET_MINUTE_SAMPLE = {
  label: 'Sample data — Dec 7, 2026 close · Demo only, not live market data',
  date: 'Dec 7, 2026',
  indices: [
    { name: 'S&P 500', value: '7,222.54', change: '-1.02%' },
    { name: 'Nasdaq', value: '—', change: '-1.49%' },
    { name: 'Dow', value: '50,420.61', change: '-0.67% (-340 pts)' },
  ],
  movers: [
    { name: 'Tesla', change: '-10.36%', why: 'SpaceX merger talks collapse' },
    { name: 'Nvidia', change: '-5.72%', why: 'Export-control concerns' },
    { name: 'Meta', change: '+3.98%', why: 'Outperformed a down market' },
    { name: 'Microsoft', change: '+1.90%', why: 'Outperformed a down market' },
  ],
  vix: 'VIX 23.26 (+7.34%)',
  watch: 'Fed decision lands Dec 9, 2:00 PM ET — watch the market reaction.',
};
