const QUIZ_KEY = 'mbti_quiz_progress'
const RESULT_KEY = 'mbti_result'

export function saveProgress(answers, currentIndex) {
  const data = {
    answers,
    currentIndex,
    timestamp: Date.now(),
  }
  try {
    localStorage.setItem(QUIZ_KEY, JSON.stringify(data))
  } catch (e) {
    console.warn('保存进度失败:', e)
  }
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(QUIZ_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    const oneDay = 24 * 60 * 60 * 1000
    if (Date.now() - data.timestamp > oneDay) {
      clearProgress()
      return null
    }
    return data
  } catch (e) {
    return null
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(QUIZ_KEY)
  } catch (e) {
    // ignore
  }
}

export function saveResult(result) {
  try {
    localStorage.setItem(RESULT_KEY, JSON.stringify({ ...result, timestamp: Date.now() }))
  } catch (e) {
    console.warn('保存结果失败:', e)
  }
}

export function loadResult() {
  try {
    const raw = localStorage.getItem(RESULT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    return null
  }
}

export function clearResult() {
  try {
    localStorage.removeItem(RESULT_KEY)
  } catch (e) {
    // ignore
  }
}
