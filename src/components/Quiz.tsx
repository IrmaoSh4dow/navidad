import { useEffect, useMemo, useRef, useState } from 'react'
import { questions } from '../data/questions'
import { ProgressMap } from './ProgressMap'

export type QuizProgress = {
  questionIndex: number
  selectedOptionId: string | null
  revealed: boolean
  answers: Array<string | null>
  completed: boolean
}

type QuizProps = {
  progress: QuizProgress
  onProgressChange: (progress: QuizProgress) => void
  onContinue: () => void
}

const optionLetters = ['A', 'B', 'C', 'D']

export function Quiz({ progress, onProgressChange, onContinue }: QuizProps) {
  const [local, setLocal] = useState(progress)
  const feedbackRef = useRef<HTMLDivElement>(null)
  const question = questions[local.questionIndex]
  const total = questions.length
  const score = useMemo(
    () =>
      local.answers.reduce((count, answer, index) => {
        return answer === questions[index]?.correctOptionId ? count + 1 : count
      }, 0),
    [local.answers],
  )

  useEffect(() => {
    setLocal(progress)
  }, [progress])

  useEffect(() => {
    if (local.revealed) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      feedbackRef.current?.scrollIntoView({
        block: 'nearest',
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
    }
  }, [local.revealed, local.questionIndex])

  const update = (next: QuizProgress) => {
    setLocal(next)
    onProgressChange(next)
  }

  const selectOption = (optionId: string) => {
    if (local.revealed || local.completed) return
    update({ ...local, selectedOptionId: optionId })
  }

  const confirmAnswer = () => {
    if (!local.selectedOptionId || local.revealed) return
    const answers = [...local.answers]
    answers[local.questionIndex] = local.selectedOptionId
    update({ ...local, answers, revealed: true })
  }

  const goNext = () => {
    if (local.questionIndex >= total - 1) {
      update({ ...local, completed: true, revealed: true })
      return
    }
    update({
      ...local,
      questionIndex: local.questionIndex + 1,
      selectedOptionId: null,
      revealed: false,
    })
  }

  const retry = () => {
    update({
      questionIndex: 0,
      selectedOptionId: null,
      revealed: false,
      answers: Array.from({ length: total }, () => null),
      completed: false,
    })
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (local.completed) return
      const key = event.key.toUpperCase()
      const letterIndex = optionLetters.indexOf(key)
      const numberIndex = Number(event.key) - 1

      if (!local.revealed && letterIndex >= 0) {
        const option = question?.options[letterIndex]
        if (option) selectOption(option.id)
      } else if (!local.revealed && numberIndex >= 0 && numberIndex < 4) {
        const option = question?.options[numberIndex]
        if (option) selectOption(option.id)
      } else if (event.key === 'Enter') {
        if (!local.revealed) confirmAnswer()
        else goNext()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const routePercent = local.completed
    ? 100
    : ((local.questionIndex + (local.revealed ? 1 : 0.35)) / total) * 100

  if (local.completed) {
    return (
      <section className="quiz-screen anim-stage" aria-labelledby="quiz-done-title">
        <div className="stage-card paper-surface worn-edge quiz-result">
          <ProgressMap current={1} />
          <p className="quiz-kicker">Bitácora de a bordo</p>
          <h1 id="quiz-done-title" className="quiz-title">
            ¡Desafío completado!
          </h1>
          <p className="quiz-score">
            {score} de {total}
          </p>
          <p>Pero todavía queda algo por descubrir.</p>
          <div className="result-actions">
            <button type="button" className="btn" onClick={onContinue}>
              Continuar hacia la carta
            </button>
            <button type="button" className="btn btn-secondary" onClick={retry}>
              Volver a intentarlo
            </button>
          </div>
        </div>
      </section>
    )
  }

  if (!question) return null

  const isCorrect = local.selectedOptionId === question.correctOptionId

  return (
    <section className="quiz-screen anim-stage" aria-labelledby="quiz-title">
      <div className="stage-card paper-surface worn-edge">
        <ProgressMap current={1} />
        <p className="quiz-kicker">Desafío de navegación</p>
        <h1 id="quiz-title" className="quiz-title">
          El cuaderno de bitácora
        </h1>

        <div className="route-progress">
          <div className="route-progress-label">
            <span>
              Pregunta {local.questionIndex + 1} de {total}
            </span>
            <span>Ruta marítima</span>
          </div>
          <div
            className="route-progress-track"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={local.questionIndex + 1}
            aria-label={`Pregunta ${local.questionIndex + 1} de ${total}`}
          >
            <div
              className="route-progress-fill"
              style={{ transform: `scaleX(${routePercent / 100})` }}
            />
            <span
              className="route-progress-ship"
              style={{ left: `${routePercent}%` }}
            />
          </div>
        </div>

        <p className="quiz-prompt">{question.prompt}</p>

        <ul className="quiz-options">
          {question.options.map((option, index) => {
            const selected = local.selectedOptionId === option.id
            const showCorrect =
              local.revealed && option.id === question.correctOptionId
            const showWrong =
              local.revealed && selected && option.id !== question.correctOptionId
            const className = [
              'quiz-option',
              selected ? 'is-selected' : '',
              showCorrect ? 'is-correct' : '',
              showWrong ? 'is-wrong' : '',
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <li key={option.id}>
                <button
                  type="button"
                  className={className}
                  onClick={() => selectOption(option.id)}
                  disabled={local.revealed}
                  aria-pressed={selected}
                >
                  <span className="option-mark">{optionLetters[index]}</span>
                  <span>{option.label}</span>
                </button>
              </li>
            )
          })}
        </ul>

        {local.revealed ? (
          <div className="quiz-feedback anim-fade" role="status" ref={feedbackRef}>
            <strong>{isCorrect ? 'Rumbo correcto' : 'El viento cambió'}</strong>
            <p>{question.explanation}</p>
          </div>
        ) : (
          <p className="hint-text">
            Elige una respuesta y confirma el rumbo. También puedes usar las teclas
            A-D o 1-4.
          </p>
        )}

        <div className="quiz-actions">
          {!local.revealed ? (
            <button
              type="button"
              className="btn"
              onClick={confirmAnswer}
              disabled={!local.selectedOptionId}
            >
              Confirmar respuesta
            </button>
          ) : (
            <button type="button" className="btn" onClick={goNext}>
              {local.questionIndex >= total - 1
                ? 'Ver resultado'
                : 'Siguiente pregunta'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
