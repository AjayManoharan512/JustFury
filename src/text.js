import { englishText } from './textEnglish.js'

// Tamil text is marked for a native speaker to review later.
function addTamilTodoPrefix(value) {
  if (typeof value === 'string') return `TODO-TA ${value}`
  if (Array.isArray(value)) return value.map(addTamilTodoPrefix)

  const tamilValue = {}
  for (const [key, child] of Object.entries(value)) {
    tamilValue[key] = addTamilTodoPrefix(child)
  }
  return tamilValue
}

export const text = {
  en: englishText,
  ta: addTamilTodoPrefix(englishText)
}
