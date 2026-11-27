import { englishText } from './textEnglish.js'
import { tamilText } from './textTamil.js'

// Use the Tamil wording where it exists and fall back to English for any missing key.
function withFallback(fallback, value) {
  if (value === undefined) return fallback
  if (typeof fallback !== 'object' || Array.isArray(fallback)) return value

  const merged = {}
  for (const [key, child] of Object.entries(fallback)) {
    merged[key] = withFallback(child, value[key])
  }
  return merged
}

export const text = {
  en: englishText,
  ta: withFallback(englishText, tamilText)
}
