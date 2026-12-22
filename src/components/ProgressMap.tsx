type StageId = 1 | 2 | 3

type ProgressMapProps = {
  current: StageId
}

const steps: { id: StageId; label: string }[] = [
  { id: 1, label: 'El desafío' },
  { id: 2, label: 'La carta' },
  { id: 3, label: 'El tesoro' },
]

export function ProgressMap({ current }: ProgressMapProps) {
  return (
    <nav className="progress-map" aria-label="Progreso de la aventura">
      <ol>
        {steps.map((step) => {
          const state =
            step.id < current ? 'is-done' : step.id === current ? 'is-active' : ''
          return (
            <li
              key={step.id}
              className={state}
              aria-current={step.id === current ? 'step' : undefined}
            >
              <span className="step-index">{step.id}</span>
              {step.label}
            </li>
          )
        })}
      </ol>
      <div className="progress-track" aria-hidden="true">
        <svg viewBox="0 0 300 10" preserveAspectRatio="none">
          <path
            d="M4 6 C 50 1, 90 9, 140 5 S 230 2, 296 6"
            fill="none"
            stroke="rgba(184,148,80,0.35)"
            strokeWidth="1.5"
          />
          <path
            d="M4 6 C 50 1, 90 9, 140 5 S 230 2, 296 6"
            fill="none"
            stroke="#B89450"
            strokeWidth="1.8"
            strokeDasharray="6 5"
            pathLength="100"
            strokeDashoffset={current === 1 ? 66 : current === 2 ? 33 : 0}
          />
        </svg>
      </div>
    </nav>
  )
}
