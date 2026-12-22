import { letter } from '../data/letter'
import { ProgressMap } from './ProgressMap'

type LetterProps = {
  onContinue: () => void
}

export function Letter({ onContinue }: LetterProps) {
  return (
    <section className="letter-screen" aria-labelledby="letter-title">
      <article className="letter-card paper-surface worn-edge anim-letter">
        <ProgressMap current={2} />
        <div className="letter-ornament" aria-hidden="true">
          <svg width="28" height="22" viewBox="0 0 28 22">
            <path d="M4 18 C8 12, 12 13, 16 8" fill="none" stroke="#2a5134" strokeWidth="1.6" />
            <path d="M8 14 L4 12 L9 13 L6 8 L11 11 L10 6 L14 10" fill="#2a5134" />
            <circle cx="11" cy="12" r="1.3" fill="#c9a15a" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path
              d="M9 1.4 L10.7 6.4 L16 6.6 L11.8 9.8 L13.2 15 L9 12.1 L4.8 15 L6.2 9.8 L2 6.6 L7.3 6.4 Z"
              fill="currentColor"
            />
          </svg>
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path
              d="M9 1.4 L10.7 6.4 L16 6.6 L11.8 9.8 L13.2 15 L9 12.1 L4.8 15 L6.2 9.8 L2 6.6 L7.3 6.4 Z"
              fill="currentColor"
            />
          </svg>
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path
              d="M9 1.4 L10.7 6.4 L16 6.6 L11.8 9.8 L13.2 15 L9 12.1 L4.8 15 L6.2 9.8 L2 6.6 L7.3 6.4 Z"
              fill="currentColor"
            />
          </svg>
          <svg width="28" height="22" viewBox="0 0 28 22">
            <path d="M24 18 C20 12, 16 13, 12 8" fill="none" stroke="#2a5134" strokeWidth="1.6" />
            <path d="M20 14 L24 12 L19 13 L22 8 L17 11 L18 6 L14 10" fill="#2a5134" />
            <circle cx="17" cy="12" r="1.3" fill="#c9a15a" />
          </svg>
        </div>
        <p className="letter-kicker">Correspondencia de Navidad</p>
        <h1 id="letter-title" className="letter-title">
          {letter.title}
        </h1>
        <div className="letter-body">
          <p>{letter.greeting}</p>
          {letter.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="letter-signoff">
            <p>{letter.closing}</p>
            <p>{letter.signature}</p>
            <p>{letter.postscript}</p>
          </div>
        </div>
        <div className="letter-seal-row" aria-hidden="true">
          <div className="mini-seal">S</div>
        </div>
        <div className="letter-actions">
          <button type="button" className="btn" onClick={onContinue}>
            Descubrir el tesoro
          </button>
        </div>
      </article>
    </section>
  )
}
