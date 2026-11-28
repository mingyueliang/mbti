import { questions } from '@/data/questions'

export function calculateResult(answers) {
  const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }

  Object.values(answers).forEach((value) => {
    if (scores[value] !== undefined) {
      scores[value]++
    }
  })

  const type = [
    scores.E >= scores.I ? 'E' : 'I',
    scores.S >= scores.N ? 'S' : 'N',
    scores.T >= scores.F ? 'T' : 'F',
    scores.J >= scores.P ? 'J' : 'P',
  ].join('')

  return {
    type,
    scores,
    dimensions: {
      EI: scores.E >= scores.I ? 'E' : 'I',
      SN: scores.S >= scores.N ? 'S' : 'N',
      TF: scores.T >= scores.F ? 'T' : 'F',
      JP: scores.J >= scores.P ? 'J' : 'P',
    },
  }
}

export function getDimensionPercentages(answers) {
  const counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }
  Object.values(answers).forEach((v) => {
    if (counts[v] !== undefined) counts[v]++
  })

  return {
    E: Math.round((counts.E / (counts.E + counts.I)) * 100) || 50,
    I: Math.round((counts.I / (counts.E + counts.I)) * 100) || 50,
    S: Math.round((counts.S / (counts.S + counts.N)) * 100) || 50,
    N: Math.round((counts.N / (counts.S + counts.N)) * 100) || 50,
    T: Math.round((counts.T / (counts.T + counts.F)) * 100) || 50,
    F: Math.round((counts.F / (counts.T + counts.F)) * 100) || 50,
    J: Math.round((counts.J / (counts.J + counts.P)) * 100) || 50,
    P: Math.round((counts.P / (counts.J + counts.P)) * 100) || 50,
  }
}

export function getTotalQuestions() {
  return questions.length
}
