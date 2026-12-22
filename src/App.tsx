import { useEffect, useMemo, useState } from 'react'
import { Intro } from './components/Intro'
import { PreIntro } from './components/PreIntro'
import { Letter } from './components/Letter'
import { Quiz, type QuizProgress } from './components/Quiz'
import { Treasure } from './components/Treasure'
import { questions } from './data/questions'
import './styles/global.css'
import './styles/animations.css'

type Stage = 'intro' | 'quiz' | 'letter' | 'treasure'

type SavedExperience = {
  stage: Stage
  quiz: QuizProgress
}

const STORAGE_KEY = 'navidad-sara-aventura'
const AUDIO_CANDIDATES = ['/audio/ambient.mp3', '/audio/ambient.ogg', '/audio/ambient.wav']

const emptyQuiz = (): QuizProgress => ({
  questionIndex: 0,
  selectedOptionId: null,
  revealed: false,
  answers: Array.from({ length: questions.length }, () => null),
  completed: false,
})

function readSavedExperience(): SavedExperience | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as SavedExperience
    if (!parsed?.stage || !parsed.quiz) return null
    return parsed
  } catch {
    return null
  }
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

async function findLocalAudio(): Promise<string | null> {
  for (const src of AUDIO_CANDIDATES) {
    try {
      const response = await fetch(src, { method: 'HEAD' })
      const type = response.headers.get('content-type') ?? ''
      if (response.ok && (type.includes('audio') || type.includes('octet-stream'))) {
        return src
      }
    } catch {
      // El archivo local no está disponible.
    }
  }
  return null
}

function WarmParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${8 + ((index * 13) % 84)}%`,
        delay: `${(index % 6) * 0.08}s`,
        dx: `${(index % 2 === 0 ? -1 : 1) * (12 + (index % 5) * 6)}px`,
      })),
    [],
  )

  return (
    <div className="particle-field" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="particle"
          style={{
            left: particle.left,
            animationDelay: particle.delay,
            ['--dx' as string]: particle.dx,
          }}
        />
      ))}
    </div>
  )
}

function GoldConfetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, index) => ({
        id: index,
        left: `${(index * 17) % 100}%`,
        delay: `${(index % 8) * 0.08}s`,
        dx: `${(index % 2 === 0 ? -1 : 1) * (10 + (index % 7) * 8)}px`,
        color: index % 3 === 0 ? '#F2E2BE' : '#B89450',
      })),
    [],
  )

  return (
    <div className="confetti-field" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="confetti-piece"
          style={{
            left: piece.left,
            animationDelay: piece.delay,
            background: piece.color,
            ['--dx' as string]: piece.dx,
          }}
        />
      ))}
    </div>
  )
}

export default function App() {
  const saved = readSavedExperience()
  const [stage, setStage] = useState<Stage>(saved?.stage ?? 'intro')
  const [showPreintro, setShowPreintro] = useState(
    () => !saved || saved.stage === 'intro',
  )
  const [quiz, setQuiz] = useState<QuizProgress>(saved?.quiz ?? emptyQuiz())
  const [opening, setOpening] = useState(false)
  const [showParticles, setShowParticles] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [audioSrc, setAudioSrc] = useState<string | null>(null)
  const [soundOn, setSoundOn] = useState(false)

  useEffect(() => {
    const payload: SavedExperience = { stage, quiz }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [stage, quiz])

  useEffect(() => {
    void findLocalAudio().then(setAudioSrc)
  }, [])

  useEffect(() => {
    if (!audioSrc) return
    const audio = new Audio(audioSrc)
    audio.loop = true
    audio.volume = 0.28
    audio.preload = 'auto'

    if (soundOn) {
      void audio.play().catch(() => {
        setSoundOn(false)
      })
    }

    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [audioSrc, soundOn])

  useEffect(() => {
    if (stage !== 'treasure' || prefersReducedMotion()) {
      setShowConfetti(false)
      return
    }
    setShowConfetti(true)
    const timeout = window.setTimeout(() => setShowConfetti(false), 3200)
    return () => window.clearTimeout(timeout)
  }, [stage])

  const startAdventure = () => {
    if (opening) return
    if (prefersReducedMotion()) {
      setStage('quiz')
      return
    }
    setOpening(true)
    setShowParticles(true)
    window.setTimeout(() => {
      setOpening(false)
      setShowParticles(false)
      setStage('quiz')
    }, 2800)
  }

  const resetExperience = () => {
    localStorage.removeItem(STORAGE_KEY)
    setQuiz(emptyQuiz())
    setStage('intro')
    setShowPreintro(true)
    setOpening(false)
    setShowParticles(false)
    setShowConfetti(false)
  }

  return (
    <div className="app-shell">
      <div className="top-bar">
        {stage !== 'intro' ? (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={resetExperience}
          >
            Reiniciar
          </button>
        ) : (
          <span />
        )}
        {audioSrc ? (
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSoundOn((value) => !value)}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Desactivar sonido' : 'Activar sonido'}
          >
            {soundOn ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 10 H8 L13 6 V18 L8 14 H4 Z M16 9 C17.5 10.5 17.5 13.5 16 15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 10 H8 L13 6 V18 L8 14 H4 Z M16 9 L20 15 M20 9 L16 15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
              </svg>
            )}
          </button>
        ) : null}
      </div>

      {showParticles ? <WarmParticles /> : null}
      {showConfetti ? <GoldConfetti /> : null}

      {stage === 'intro' && showPreintro ? (
        <PreIntro onContinue={() => setShowPreintro(false)} />
      ) : null}
      {stage === 'intro' && !showPreintro ? (
        <Intro opening={opening} onStart={startAdventure} />
      ) : null}
      {stage === 'quiz' ? (
        <Quiz
          progress={quiz}
          onProgressChange={setQuiz}
          onContinue={() => setStage('letter')}
        />
      ) : null}
      {stage === 'letter' ? (
        <Letter onContinue={() => setStage('treasure')} />
      ) : null}
      {stage === 'treasure' ? (
        <Treasure
          onRestart={() => {
            setStage('intro')
            setShowPreintro(true)
          }}
        />
      ) : null}
    </div>
  )
}
