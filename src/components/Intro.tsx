import { useEffect, useRef, useState } from 'react'
import { introLegend, introNarration } from '../data/intro'
import { HeroesScene } from './HeroesScene'
import { ProgressMap } from './ProgressMap'

type IntroProps = {
  opening: boolean
  onStart: () => void
}

type IntroPhase = 'legend' | 'narration' | 'invite'

const stars = Array.from({ length: 54 }, (_, index) => ({
  id: index,
  left: `${(index * 19 + 7) % 100}%`,
  top: `${(index * 13 + 4) % 62}%`,
  size: index % 6 === 0 ? 3 : index % 3 === 0 ? 2 : 1.5,
  delay: `${(index % 9) * 0.32}s`,
}))

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function lineDurationMs(line: string) {
  return Math.max(5600, 3200 + line.length * 70)
}

export function Intro({ opening, onStart }: IntroProps) {
  const [phase, setPhase] = useState<IntroPhase>('legend')
  const [lineIndex, setLineIndex] = useState(0)
  const activeStory = phase === 'legend' ? introLegend : introNarration
  const lines = activeStory.lines
  const currentLine = lines[lineIndex]
  const storyRef = useRef({ phase, lineIndex })
  const advancingRef = useRef(false)
  storyRef.current = { phase, lineIndex }

  const goToNarration = () => {
    setLineIndex(0)
    setPhase('narration')
  }

  const revealInvite = () => {
    setPhase('invite')
  }

  const advanceStory = () => {
    if (advancingRef.current) return
    const current = storyRef.current
    if (current.phase === 'invite') return

    advancingRef.current = true
    window.setTimeout(() => {
      advancingRef.current = false
    }, 450)

    const storyLines =
      current.phase === 'legend' ? introLegend.lines : introNarration.lines

    if (current.lineIndex >= storyLines.length - 1) {
      if (current.phase === 'legend') goToNarration()
      else revealInvite()
      return
    }
    setLineIndex(current.lineIndex + 1)
  }

  const skipStory = () => {
    if (phase === 'legend') {
      goToNarration()
      return
    }
    revealInvite()
  }

  const advanceStoryRef = useRef(advanceStory)
  advanceStoryRef.current = advanceStory

  useEffect(() => {
    if (phase === 'invite' || prefersReducedMotion() || !currentLine) return

    const scheduledPhase = phase
    const scheduledIndex = lineIndex
    const timeout = window.setTimeout(() => {
      if (
        storyRef.current.phase !== scheduledPhase ||
        storyRef.current.lineIndex !== scheduledIndex
      ) {
        return
      }
      advanceStoryRef.current()
    }, lineDurationMs(currentLine))

    return () => window.clearTimeout(timeout)
  }, [currentLine, lineIndex, phase])

  useEffect(() => {
    if (phase === 'invite') return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowRight') {
        event.preventDefault()
        advanceStory()
      }
      if (event.key === 'Escape') {
        skipStory()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const showingStory = phase === 'legend' || phase === 'narration'

  return (
    <section
      className={`intro-screen ${showingStory ? 'is-narrating' : 'is-inviting'} ${phase === 'legend' ? 'is-legend' : ''}`}
      aria-labelledby={phase === 'invite' ? 'intro-title' : 'intro-narration-title'}
    >
      <div className="night-sky" aria-hidden="true">
        {stars.map((star) => (
          <span
            key={star.id}
            className="star anim-star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
            }}
          />
        ))}
        <span className="moon" />
        <span className="moon-glow" />
      </div>

      <svg className="nautical-map" viewBox="0 0 860 560" aria-hidden="true">
        <rect x="18" y="18" width="824" height="524" fill="rgba(23,59,80,0.18)" stroke="rgba(184,148,80,0.35)" />
        <g fill="none" stroke="rgba(242,226,190,0.22)" strokeWidth="1">
          <path d="M50 90 H810" />
          <path d="M50 170 H810" />
          <path d="M50 250 H810" />
          <path d="M50 330 H810" />
          <path d="M50 410 H810" />
          <path d="M50 490 H810" />
          <path d="M130 50 V510" />
          <path d="M250 50 V510" />
          <path d="M370 50 V510" />
          <path d="M490 50 V510" />
          <path d="M610 50 V510" />
          <path d="M730 50 V510" />
        </g>
        <g fill="none" stroke="rgba(184,148,80,0.28)" strokeWidth="0.8">
          <path d="M430 280 L130 90" />
          <path d="M430 280 L730 90" />
          <path d="M430 280 L130 490" />
          <path d="M430 280 L730 490" />
          <path d="M430 280 L430 50" />
          <path d="M430 280 L430 510" />
          <path d="M430 280 L50 280" />
          <path d="M430 280 L810 280" />
        </g>
        <g fill="rgba(217,191,139,0.18)" stroke="rgba(242,226,190,0.4)" strokeWidth="1.3">
          <path d="M168 228 C196 188, 258 184, 286 214 C308 238, 286 278, 242 286 C196 294, 150 262, 168 228 Z" />
          <path d="M468 148 C516 122, 586 136, 606 176 C620 206, 582 238, 534 232 C490 226, 446 176, 468 148 Z" />
          <path d="M598 332 C636 304, 706 314, 726 352 C740 380, 700 408, 656 400 C616 392, 578 358, 598 332 Z" />
          <path d="M250 390 C276 372, 318 380, 328 406 C336 426, 308 444, 278 438 C252 432, 234 408, 250 390 Z" />
        </g>
        <path
          className="map-route"
          d="M196 246 C 290 278, 370 176, 512 178 S 680 268, 702 348"
          fill="none"
          stroke="#B89450"
          strokeWidth="1.8"
          strokeDasharray="6 8"
        />
        <circle cx="196" cy="246" r="4" fill="#A62925" />
        <circle cx="702" cy="348" r="4" fill="#A62925" />
        <g transform="translate(742 92)">
          <circle cx="0" cy="0" r="28" fill="none" stroke="#B89450" strokeWidth="1.4" />
          <polygon points="0,-22 4,0 0,-4 -4,0" fill="#A62925" />
          <polygon points="0,22 -4,0 0,4 4,0" fill="#F2E2BE" />
        </g>
      </svg>

      <div className="ocean-layer" aria-hidden="true">
        <svg className="ship-silhouette" viewBox="0 0 220 90">
          <path d="M18 62 H198 L176 78 H42 Z" fill="#0a1c28" />
          <path d="M108 18 V62" stroke="#0a1c28" strokeWidth="3" />
          <path d="M108 22 L156 50 H108 Z" fill="#102838" />
          <path d="M108 28 L68 54 H108 Z" fill="#0d2230" />
        </svg>
        <span className="wave wave-a anim-ocean" />
        <span className="wave wave-b anim-ocean" />
        <span className="wave wave-c" />
      </div>

      <svg
        className="compass-ornament anim-compass"
        viewBox="0 0 220 220"
        aria-hidden="true"
      >
        <circle cx="110" cy="110" r="92" fill="rgba(12,28,40,0.28)" stroke="#B89450" strokeWidth="2.4" />
        <circle cx="110" cy="110" r="74" fill="none" stroke="#D9BF8B" strokeWidth="1.2" />
        <circle cx="110" cy="110" r="58" fill="none" stroke="rgba(184,148,80,0.45)" strokeWidth="1" />
        <g className="anim-needle">
          <polygon points="110,28 120,110 110,100 100,110" fill="#A62925" />
          <polygon points="110,192 100,110 110,120 120,110" fill="#F2E2BE" />
        </g>
        <circle cx="110" cy="110" r="7" fill="#B89450" />
        <text x="110" y="24" textAnchor="middle" fill="#F2E2BE" fontSize="13">N</text>
        <text x="110" y="208" textAnchor="middle" fill="#D9BF8B" fontSize="12">S</text>
        <text x="18" y="114" textAnchor="middle" fill="#D9BF8B" fontSize="12">O</text>
        <text x="202" y="114" textAnchor="middle" fill="#D9BF8B" fontSize="12">E</text>
      </svg>

      <svg className="log-pose" viewBox="0 0 120 160" aria-hidden="true">
        <rect x="38" y="18" width="44" height="18" rx="2" fill="#8a6230" />
        <circle cx="60" cy="78" r="36" fill="rgba(23,59,80,0.55)" stroke="#B89450" strokeWidth="3" />
        <circle cx="60" cy="78" r="24" fill="none" stroke="#D9BF8B" strokeWidth="1.2" />
        <path d="M60 58 V98 M40 78 H80" stroke="#F2E2BE" strokeWidth="1.2" />
        <circle cx="60" cy="78" r="4" fill="#A62925" />
        <path d="M48 118 H72 L66 142 H54 Z" fill="#6b4424" />
      </svg>

      <svg className="pine-branch left" viewBox="0 0 260 190" aria-hidden="true">
        <path d="M12 176 C 48 136, 86 144, 118 104" fill="none" stroke="#234a32" strokeWidth="8" strokeLinecap="round" />
        <path d="M58 140 L30 124 L68 132 L42 98 L82 118 L68 78 L102 110" fill="#1d3f2b" />
        <path d="M112 108 L90 78 L128 96 L120 56 L150 90 L158 50 L176 88" fill="#245338" />
        <circle className="warm-light anim-light" cx="74" cy="124" r="4.2" fill="#e8c27a" />
        <circle className="warm-light anim-light" cx="122" cy="90" r="3.6" fill="#e8c27a" />
        <circle className="warm-light anim-light" cx="158" cy="70" r="3.2" fill="#f0d7a4" />
      </svg>

      <svg className="pine-branch right" viewBox="0 0 260 190" aria-hidden="true">
        <path d="M12 176 C 48 136, 86 144, 118 104" fill="none" stroke="#234a32" strokeWidth="8" strokeLinecap="round" />
        <path d="M58 140 L30 124 L68 132 L42 98 L82 118 L68 78 L102 110" fill="#1d3f2b" />
        <path d="M112 108 L90 78 L128 96 L120 56 L150 90 L158 50 L176 88" fill="#245338" />
        <circle className="warm-light anim-light" cx="88" cy="114" r="4.2" fill="#e8c27a" />
        <circle className="warm-light anim-light" cx="136" cy="78" r="3.6" fill="#e8c27a" />
      </svg>

      {showingStory ? (
        <div className={`intro-narration ${phase === 'legend' ? 'is-legend' : ''}`}>
          <p className="intro-kicker intro-kicker-light" id="intro-narration-title">
            {activeStory.kicker}
          </p>
          {phase === 'legend' ? <HeroesScene /> : null}
          <button
            type="button"
            className="narration-stage"
            onClick={advanceStory}
            aria-live="polite"
          >
            <span key={`${phase}-${currentLine}`} className="narration-line anim-narration">
              {currentLine}
            </span>
          </button>
          <div className="narration-dots" aria-hidden="true">
            {lines.map((line, index) => (
              <span
                key={line}
                className={index <= lineIndex ? 'is-active' : ''}
              />
            ))}
          </div>
          <p className="narration-hint">{activeStory.continueHint}</p>
          <div className="intro-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={skipStory}
            >
              {activeStory.skipLabel}
            </button>
          </div>
        </div>
      ) : (
        <div className="intro-content anim-stage">
          <div className="intro-invite paper-surface worn-edge">
            <p className="intro-kicker">Grand Line · Nochebuena</p>
            <div className={`envelope ${opening ? 'is-opening' : 'anim-envelope'}`}>
              <div className="envelope-body" />
              <div className="envelope-liner" />
              <div className="envelope-scroll">
                <span>Para Sara</span>
              </div>
              <div className="envelope-pocket" />
              <div className="envelope-flap">
                <span className="envelope-flap-back" />
              </div>
              <div className="wax-seal" aria-hidden="true">
                S
              </div>
            </div>
            <h1 id="intro-title" className="intro-title">
              Una aventura de Navidad
            </h1>
            <p className="intro-subtitle">Para Sara, una navegante muy especial.</p>
            <div className="intro-actions">
              <button
                type="button"
                className="btn"
                onClick={onStart}
                disabled={opening}
              >
                Comenzar aventura
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="intro-progress">
        <ProgressMap current={1} />
      </div>
    </section>
  )
}
