import { useState } from 'react'
import { getStageState } from './pipeline.js'

const stages = [
  { name: 'Install', detail: 'Get dependencies ready', icon: '↓' },
  { name: 'Test', detail: 'Check everything works', icon: '✓' },
  { name: 'Build', detail: 'Package the application', icon: '⌘' },
  { name: 'Deploy', detail: 'Ship it to the world', icon: '↑' },
]

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

function PipelineIllustration() {
  return (
    <svg className="hero-art" viewBox="0 0 440 330" role="img" aria-labelledby="art-title">
      <title id="art-title">A colorful illustration of a software pipeline</title>
      <defs>
        <linearGradient id="card-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f3f5ff" />
        </linearGradient>
        <linearGradient id="orb-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#8377ff" />
          <stop offset="100%" stopColor="#4c45d9" />
        </linearGradient>
      </defs>
      <circle cx="336" cy="92" r="68" fill="#e9e7ff" />
      <circle cx="89" cy="242" r="39" fill="#d9f6ec" />
      <path d="M94 78c27-44 97-45 124-3" fill="none" stroke="#c9c4ff" strokeDasharray="5 8" strokeWidth="3" />
      <rect x="77" y="60" width="286" height="213" rx="24" fill="url(#card-gradient)" stroke="#e9eaf2" strokeWidth="2" />
      <rect x="102" y="86" width="51" height="8" rx="4" fill="#dfe1eb" />
      <circle cx="329" cy="90" r="5" fill="#dfe1eb" />
      <rect x="103" y="120" width="55" height="103" rx="14" fill="#f0efff" />
      <rect x="170" y="120" width="55" height="103" rx="14" fill="#e7f8f2" />
      <rect x="237" y="120" width="55" height="103" rx="14" fill="#fff3dd" />
      <rect x="304" y="120" width="35" height="103" rx="14" fill="#fcecf0" />
      <circle cx="130" cy="150" r="12" fill="#796cff" />
      <path d="m125 150 4 4 7-8" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      <circle cx="197" cy="150" r="12" fill="#4cbd91" />
      <path d="m192 150 4 4 7-8" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
      <circle cx="264" cy="150" r="12" fill="#f2b34e" />
      <path d="M259 150h10" stroke="#fff" strokeLinecap="round" strokeWidth="2.5" />
      <circle cx="321" cy="150" r="9" fill="#e78ca1" />
      <path d="M126 176h8M193 176h8M260 176h8M317 176h8" stroke="#c9cbd7" strokeLinecap="round" strokeWidth="4" />
      <path d="M143 254h155" stroke="#e6e8f0" strokeLinecap="round" strokeWidth="6" />
      <path d="M143 254h103" stroke="#7c70f5" strokeLinecap="round" strokeWidth="6" />
      <circle cx="247" cy="254" r="8" fill="url(#orb-gradient)" />
      <path d="m348 62 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#ffc96e" />
      <circle cx="67" cy="124" r="6" fill="#f2b34e" />
      <circle cx="374" cy="236" r="7" fill="#7acfb0" />
    </svg>
  )
}

function App() {
  const [activeStage, setActiveStage] = useState(-1)
  const [completedStages, setCompletedStages] = useState([])
  const [isRunning, setIsRunning] = useState(false)
  const [hasRun, setHasRun] = useState(false)

  const runPipeline = async () => {
    if (isRunning) return

    setIsRunning(true)
    setHasRun(false)
    setCompletedStages([])

    for (let index = 0; index < stages.length; index += 1) {
      setActiveStage(index)
      await wait(650)
      setCompletedStages((completed) => [...completed, index])
    }

    setActiveStage(-1)
    setIsRunning(false)
    setHasRun(true)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Pipeline Playground home">
          <span className="brand-mark" aria-hidden="true">P</span>
          <span>pipeline<span className="brand-light">playground</span></span>
        </a>
        <span className="topbar-note"><span className="online-dot" /> Demo environment</span>
      </header>

      <main id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> A LITTLE SPACE TO SHIP</div>
            <h1 id="hero-title">Good things happen <span>in stages.</span></h1>
            <p className="hero-description">
              A tiny React app with a pretend pipeline. Build it, test it, and deploy it to see every stage light up.
            </p>
            <a className="text-link" href="#pipeline">Meet your pipeline <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-visual"><PipelineIllustration /></div>
        </section>

        <section className="pipeline-card" id="pipeline" aria-labelledby="pipeline-title">
          <div className="pipeline-heading">
            <div>
              <div className="section-kicker">YOUR FIRST WORKFLOW</div>
              <h2 id="pipeline-title">The road to production</h2>
              <p>Four simple steps. One very satisfying green checkmark.</p>
            </div>
            <button className="run-button" type="button" onClick={runPipeline} disabled={isRunning}>
              <span aria-hidden="true">{isRunning ? '◌' : '▶'}</span>
              {isRunning ? 'Pipeline running…' : hasRun ? 'Run it again' : 'Run demo pipeline'}
            </button>
          </div>

          <ol className="stage-list" aria-label="Pipeline stages" aria-live="polite">
            {stages.map((stage, index) => {
              const status = getStageState(index, activeStage, completedStages)
              return (
                <li className={`stage stage-${status}`} key={stage.name}>
                  <div className="stage-topline">
                    <span className="stage-icon" aria-hidden="true">
                      {status === 'complete' ? '✓' : stage.icon}
                    </span>
                    <span className="stage-connector" aria-hidden="true" />
                  </div>
                  <span className="stage-number">STEP 0{index + 1}</span>
                  <h3>{stage.name}</h3>
                  <p>{stage.detail}</p>
                  <span className="stage-status">
                    {status === 'complete' ? 'Complete' : status === 'running' ? 'In progress' : 'Waiting'}
                  </span>
                </li>
              )
            })}
          </ol>

          <div className={`pipeline-footer${hasRun ? ' pipeline-footer-success' : ''}`} role="status">
            <span className="footer-icon" aria-hidden="true">{hasRun ? '✓' : '✦'}</span>
            <span>{hasRun ? 'All stages passed. You’re ready to ship!' : 'No setup, services, or secret handshake required.'}</span>
            <span className="footer-hint">{hasRun ? 'PIPELINE PASSED' : 'LOCAL DEMO'}</span>
          </div>
        </section>
      </main>

      <footer className="page-footer">
        <span>Made for trying things out.</span>
        <span>React <i /> Vite <i /> CI/CD ready</span>
      </footer>
    </div>
  )
}

export default App
