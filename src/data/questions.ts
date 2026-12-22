export type QuizOption = {
  id: string
  label: string
}

export type QuizQuestion = {
  id: string
  prompt: string
  options: QuizOption[]
  correctOptionId: string
  explanation: string
}

export const questions: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: '¿Qué objeto le entregó Shanks a Luffy cuando era pequeño?',
    options: [
      { id: 'a', label: 'Una espada' },
      { id: 'b', label: 'Su sombrero de paja' },
      { id: 'c', label: 'Una brújula' },
      { id: 'd', label: 'Una moneda de oro' },
    ],
    correctOptionId: 'b',
    explanation:
      'Shanks le confió a Luffy su sombrero de paja, con la promesa de devolvérselo cuando se convirtiera en un gran pirata.',
  },
  {
    id: 'q2',
    prompt: '¿Quién derrotó a Doflamingo en Dressrosa?',
    options: [
      { id: 'a', label: 'Trafalgar Law' },
      { id: 'b', label: 'Sabo' },
      { id: 'c', label: 'Monkey D. Luffy' },
      { id: 'd', label: 'Fujitora' },
    ],
    correctOptionId: 'c',
    explanation:
      'Luffy venció a Doflamingo en Dressrosa y liberó al reino de su dominio.',
  },
  {
    id: 'q3',
    prompt: '¿Qué isla es conocida por ser el hogar de los gyojin?',
    options: [
      { id: 'a', label: 'Sabaody' },
      { id: 'b', label: 'Zou' },
      { id: 'c', label: 'Punk Hazard' },
      { id: 'd', label: 'Isla Gyojin' },
    ],
    correctOptionId: 'd',
    explanation:
      'La Isla Gyojin, en las profundidades bajo el Red Line, es el hogar de los gyojin y los tritones.',
  },
]
