import { useEffect, useRef, useState } from 'react'
import { introPre } from '../data/intro'

type PreIntroProps = {
  onContinue: () => void
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function lineDurationMs(line: string) {
  return Math.max(5600, 3200 + line.length * 70)
}

export function PreIntro({ onContinue }: PreIntroProps) {
  const [phase, setPhase] = useState<'text' | 'video'>('text')
  const [lineIndex, setLineIndex] = useState(0)
  const [videoReady, setVideoReady] = useState(false)
  const [videoMissing, setVideoMissing] = useState(false)
  const [videoEnded, setVideoEnded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const advancingRef = useRef(false)
  const lineIndexRef = useRef(0)
  const lines = introPre.lines
  const currentLine = lines[lineIndex]
  lineIndexRef.current = lineIndex

  const goToVideo = () => {
    setPhase('video')
  }

  const skipVideo = () => {
    const video = videoRef.current
    if (video) {
      video.pause()
    }
    onContinue()
  }

  const advanceText = () => {
    if (phase !== 'text' || advancingRef.current) return
    advancingRef.current = true
    window.setTimeout(() => {
      advancingRef.current = false
    }, 450)

    if (lineIndexRef.current >= lines.length - 1) {
      goToVideo()
      return
    }
    setLineIndex((current) => current + 1)
  }

  useEffect(() => {
    if (phase !== 'text' || prefersReducedMotion() || !currentLine) return

    const scheduledIndex = lineIndex
    const timeout = window.setTimeout(() => {
      if (lineIndexRef.current !== scheduledIndex) return
      advanceText()
    }, lineDurationMs(currentLine))

    return () => window.clearTimeout(timeout)
  }, [currentLine, lineIndex, phase])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (phase === 'text') {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowRight') {
          event.preventDefault()
          advanceText()
        }
        if (event.key === 'Escape') {
          goToVideo()
        }
        return
      }

      if (event.key === 'Escape') {
        skipVideo()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  useEffect(() => {
    if (phase !== 'video' || videoMissing) return
    const video = videoRef.current
    if (!video) return
    void video.play().catch(() => {
      // El navegador puede bloquear la reproducción automática.
    })
  }, [phase, videoMissing])

  const canContinue = videoMissing || videoEnded

  return (
    <section
      className={`intro-screen preintro-screen ${phase === 'text' ? 'is-narrating' : 'is-video'}`}
      aria-labelledby="preintro-title"
    >
      <div className="night-sky" aria-hidden="true">
        <span className="moon" />
        <span className="moon-glow" />
      </div>

      {phase === 'text' ? (
        <div className="intro-narration">
          <p className="intro-kicker intro-kicker-light" id="preintro-title">
            {introPre.kicker}
          </p>
          <button
            type="button"
            className="narration-stage"
            onClick={advanceText}
            aria-live="polite"
          >
            <span key={currentLine} className="narration-line anim-narration">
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
          <p className="narration-hint">{introPre.continueHint}</p>
          <div className="intro-actions">
            <button type="button" className="btn btn-ghost" onClick={goToVideo}>
              {introPre.skipLabel}
            </button>
          </div>
        </div>
      ) : (
        <div className="preintro-video anim-stage">
          <p className="intro-kicker intro-kicker-light" id="preintro-title">
            Una primera impresión
          </p>
          <div className="preintro-frame">
            {videoMissing ? (
              <div className="preintro-placeholder">
                <strong>Vídeo pendiente</strong>
                <p>{introPre.videoMissing}</p>
              </div>
            ) : (
              <video
                ref={videoRef}
                className={videoReady ? 'is-ready' : ''}
                src={introPre.videoSrc}
                controls
                playsInline
                preload="auto"
                onLoadedData={() => setVideoReady(true)}
                onEnded={() => setVideoEnded(true)}
                onError={() => setVideoMissing(true)}
              />
            )}
          </div>
          {canContinue ? (
            <div className="intro-actions">
              <button type="button" className="btn" onClick={onContinue}>
                {introPre.continueLabel}
              </button>
            </div>
          ) : (
            <p className="narration-hint">{introPre.videoHint}</p>
          )}
          <div className="intro-actions">
            <button type="button" className="btn btn-ghost" onClick={skipVideo}>
              {introPre.skipVideoLabel}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
