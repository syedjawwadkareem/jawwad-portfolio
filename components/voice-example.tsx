'use client'

import { useEffect, useState, type CSSProperties } from 'react'

const transcript = [
  ['Caller', '“Can I arrange a repair for Friday?”'],
  ['Voice agent', '“I can pass that on. Can we text you at this number?”'],
  ['SMS', '“We received your request for Friday and will confirm a time.”'],
]

export function VoiceExample() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (step === transcript.length - 1) {
        setPlaying(false)
        setFinished(true)
      } else setStep(step + 1)
    }, 3900)
    return () => clearTimeout(timer)
  }, [playing, step])

  function togglePlayback() {
    if (finished) {
      setFinished(false)
      setStep(0)
    }
    setPlaying(!playing)
  }

  return <section className="case-section" aria-labelledby="call-example">
    <h2 id="call-example">Example call</h2>
    <div className={'demo' + (playing ? ' playing' : '')}>
      <div>
        <button type="button" onClick={togglePlayback}>{playing ? 'Pause' : finished ? 'Replay' : 'Play example'}</button>
        <div className="wave" aria-hidden>
          {Array.from({length:28}, (_,i) => <i key={i} style={{
            '--level': Math.round(16 + Math.abs(Math.sin(i * 1.3) * Math.sin(i * .27)) * 84) + '%',
            '--delay': -i * 97 + 'ms',
          } as CSSProperties} />)}
        </div>
      </div>
      <p aria-live="polite"><strong>{transcript[step][0]}</strong> {transcript[step][1]}</p>
      <small>Simulated call · No audio</small>
    </div>
    <details className="case-transcript">
      <summary>Read the transcript</summary>
      <ol>{transcript.map(([speaker, line]) => <li key={speaker}><strong>{speaker}</strong> {line}</li>)}</ol>
    </details>
  </section>
}
