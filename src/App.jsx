import { useEffect, useMemo, useRef, useState } from 'react'
import { SCENARIOS, MARKET_MINUTE_SAMPLE } from './data/scenarios.js'
import './App.css'

function MarketMinuteCard() {
  return (
    <section className="card market-minute">
      <div className="card-eyebrow">US Market Minute · Daily close</div>
      <h2>Today&apos;s market, in one minute</h2>
      <p className="sample-note">{MARKET_MINUTE_SAMPLE.label}</p>
      <div className="indices">
        {MARKET_MINUTE_SAMPLE.indices.map((i) => (
          <div key={i.name} className="index">
            <span className="index-name">{i.name}</span>
            <span className="index-value">{i.value}</span>
            <span className={i.change.startsWith('-') ? 'down' : 'up'}>{i.change}</span>
          </div>
        ))}
      </div>
      <ul className="movers">
        {MARKET_MINUTE_SAMPLE.movers.map((m) => (
          <li key={m.name}>
            <strong>{m.name}</strong>
            <span className={m.change.startsWith('-') ? 'down' : 'up'}>{m.change}</span>
            <span className="mover-why">{m.why}</span>
          </li>
        ))}
      </ul>
      <p className="watch">
        {MARKET_MINUTE_SAMPLE.vix} · {MARKET_MINUTE_SAMPLE.watch}
      </p>
    </section>
  )
}

function Trainer() {
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [selected, setSelected] = useState(new Set())
  const [revealed, setRevealed] = useState(false)
  const [done, setDone] = useState(new Set())
  const [secondsLeft, setSecondsLeft] = useState(60)
  const secondsRef = useRef(60)

  // 60-second countdown per scenario. It stops as soon as you check your
  // answers, and reveals them automatically when it hits zero.
  useEffect(() => {
    if (revealed) return
    const id = setInterval(() => {
      secondsRef.current = Math.max(0, secondsRef.current - 1)
      setSecondsLeft(secondsRef.current)
      if (secondsRef.current === 0) {
        clearInterval(id)
        setRevealed(true)
        setDone((prev) => new Set([...prev, SCENARIOS[scenarioIdx].id]))
      }
    }, 1000)
    return () => clearInterval(id)
  }, [scenarioIdx, revealed])

  function resetTimer() {
    secondsRef.current = 60
    setSecondsLeft(60)
  }

  function goToScenario(i) {
    setScenarioIdx(i)
    setSelected(new Set())
    setRevealed(false)
    resetTimer()
  }

  const scenario = SCENARIOS[scenarioIdx]
  const correct = useMemo(
    () => scenario.options.filter((o) => o.isFlag).length,
    [scenario],
  )
  const pickedCorrect = scenario.options.filter(
    (o, i) => o.isFlag && selected.has(i),
  ).length
  const pickedWrong = scenario.options.filter(
    (o, i) => !o.isFlag && selected.has(i),
  ).length

  function toggle(i) {
    if (revealed) return
    const next = new Set(selected)
    if (next.has(i)) next.delete(i)
    else next.add(i)
    setSelected(next)
  }

  function check() {
    setRevealed(true)
    setDone(new Set([...done, scenario.id]))
  }

  function nextScenario() {
    goToScenario((scenarioIdx + 1) % SCENARIOS.length)
  }

  return (
    <section className="card trainer">
      <div className="card-eyebrow">Scam Radar · 60-second trainer</div>
      <h2>Can you spot the scam?</h2>
      <p className="trainer-intro">
        Read the story, then tap every red flag you can find. No real names, no
        real platforms — every scenario is fictionalized, so you learn the
        pattern without meeting the people.
      </p>

      <div className="scenario-tabs">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.id}
            className={`tab ${i === scenarioIdx ? 'active' : ''} ${done.has(s.id) ? 'completed' : ''}`}
            onClick={() => goToScenario(i)}
          >
            {done.has(s.id) ? '✓ ' : ''}{s.category}
          </button>
        ))}
      </div>

      <blockquote className="hook">“{scenario.hook}”</blockquote>
      <h3>{scenario.title}</h3>
      <div className="timer-row">
        <span className={`timer ${!revealed && secondsLeft <= 10 ? 'low' : ''}`}>
          {revealed
            ? secondsLeft === 0
              ? '⏱ Time’s up — 60 seconds'
              : `⏱ Answered with ${secondsLeft}s to spare`
            : `⏱ ${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')} left`}
        </span>
        <span className="timer-note">A scammer wants a fast yes. Practice a right one.</span>
      </div>
      <div className="story">
        {scenario.story.map((m, i) => (
          <div key={i} className="message">
            <span className="message-from">{m.from}</span>
            <p>{m.text}</p>
          </div>
        ))}
      </div>

      <p className="options-label">Which of these are red flags? Tap all that apply.</p>
      <div className="options">
        {scenario.options.map((o, i) => {
          const isPicked = selected.has(i)
          const cls = revealed
            ? o.isFlag
              ? 'option correct'
              : isPicked
                ? 'option wrong'
                : 'option muted'
            : isPicked
              ? 'option picked'
              : 'option'
          return (
            <button key={i} className={cls} onClick={() => toggle(i)}>
              <span className="option-mark">
                {revealed ? (o.isFlag ? '🚩' : isPicked ? '✕' : '·') : isPicked ? '✓' : '○'}
              </span>
              <span className="option-text">{o.text}</span>
              {revealed && <span className="option-why">{o.why}</span>}
            </button>
          )
        })}
      </div>

      {!revealed ? (
        <button className="primary-btn" onClick={check} disabled={selected.size === 0}>
          Check my answers
        </button>
      ) : (
        <div className="result">
          {secondsLeft === 0 && (
            <p className="time-up">
              Time ran out. A scammer counts on you deciding fast — this
              trainer counts on you deciding right. Run it again and beat
              the clock.
            </p>
          )}
          <p className="score">
            You caught {pickedCorrect} of {correct} red flags
            {pickedWrong > 0 ? ` — and flagged ${pickedWrong} thing${pickedWrong > 1 ? 's' : ''} that was not a red flag` : ' — and flagged nothing innocent'}.
          </p>
          <h4>Your 3-second self-check</h4>
          <ol className="checklist">
            {scenario.checklist.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
          <button className="primary-btn" onClick={nextScenario}>
            Next scenario →
          </button>
        </div>
      )}

      <p className="progress">
        {done.size} of {SCENARIOS.length} scenarios completed · Scam Radar is
        education, not investment advice.
      </p>
    </section>
  )
}

const VERIFY_STEPS = [
  {
    title: '1 · Verify the recipient',
    body: 'Before you send anything, confirm who you are really paying — independently. Call the company back on the number printed in its official app or on its official site, never a number from the message that reached you. For an investment platform, check first that it is registered with the SEC or FINRA.',
  },
  {
    title: '2 · Verify the channel',
    body: 'Open the official app yourself — never tap a link in a text, email, or DM to reach your bank, broker, or exchange. Check the domain letter by letter: one letter off means a different site.',
  },
  {
    title: '3 · Take a cooling-off period',
    body: 'Wait 24 hours and talk to someone you trust before you send money. Urgency is the scammer’s tool — a real opportunity will still be there tomorrow. And remember: never pay a fee, tax, or deposit to withdraw your own money. That demand is the scam, not the cost of doing business.',
  },
]

function VerifySteps() {
  const [checked, setChecked] = useState(new Set())

  function toggle(i) {
    const next = new Set(checked)
    if (next.has(i)) next.delete(i)
    else next.add(i)
    setChecked(next)
  }

  const allDone = checked.size === VERIFY_STEPS.length

  return (
    <section className="card verify">
      <div className="card-eyebrow">Before you send money anywhere</div>
      <h2>Three checks before you wire money</h2>
      <p className="verify-intro">
        Run all three before any transfer. Tap each one when you have
        actually done it — don’t send until all three are checked.
      </p>
      <div className="verify-steps">
        {VERIFY_STEPS.map((s, i) => (
          <button
            key={s.title}
            className={`verify-step ${checked.has(i) ? 'done' : ''}`}
            onClick={() => toggle(i)}
            aria-pressed={checked.has(i)}
          >
            <span className="verify-box">{checked.has(i) ? '✓' : '○'}</span>
            <span className="verify-text">
              <strong>{s.title}</strong>
              <span>{s.body}</span>
            </span>
          </button>
        ))}
      </div>
      <p className="verify-progress">
        {checked.size} of {VERIFY_STEPS.length} checks done
        {allDone
          ? ' — all three done. If anything still feels off, stop and call the official number.'
          : ' — don’t send until all three are checked.'}
      </p>
      <p className="sources">
        Patterns in this trainer are drawn from public investor alerts by the
        SEC, FINRA, and FTC. No victim names, amounts, chat logs, or transfer
        screenshots are used anywhere in this app.
      </p>
    </section>
  )
}

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <div className="brand">
          <span className="brand-mark">M</span>
          <span className="brand-name">Scam Radar</span>
        </div>
        <h1>Spot the scam in 60 seconds — before it spots your savings.</h1>
        <p className="hero-sub">
          A free trainer that teaches everyday investors to recognize the six
          most common investment scams — plus the daily US market close in one
          minute. Built for the people scammers target first: new investors,
          busy parents, and anyone investing for the first time.
        </p>
        <div className="hero-tags">
          <span>60-second trainer</span>
          <span>6 real-world patterns</span>
          <span>Daily market minute</span>
          <span>Free forever</span>
        </div>
      </header>

      <main>
        <Trainer />
        <MarketMinuteCard />
        <VerifySteps />
      </main>

      <footer>
        <p>
          Not financial advice. This is scam-prevention education, not
          investment advice. Scam Radar never asks for your money, your
          password, or your account details — anyone who does is the scam.
        </p>
        <p className="footer-note">
          Built for the AWS Amplify Your Ideas hackathon · Category:
          #social-good · Built with React + Vite, ready to deploy on the AWS
          Amplify free tier.
        </p>
      </footer>
    </div>
  )
}
