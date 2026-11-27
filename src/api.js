import { getMockResponse } from './mockData.js'
import { tidyText } from './tidyText.js'

const responseTypes = ['question', 'result', 'draft', 'info', 'safety']
const questionInputs = ['text', 'single_choice', 'yes_no']
const caseKinds = ['criminal', 'civil', 'unknown']
const documentTypes = ['police_complaint', 'magistrate_complaint', 'legal_notice']

function isStringList(value) {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

// Check every field the screens depend on before using an API response.
function isValidChatResponse(data) {
  if (!data || typeof data !== 'object') return false
  if (!responseTypes.includes(data.type) || !['en', 'ta'].includes(data.language)) return false
  if (typeof data.scenario_id !== 'string' || !caseKinds.includes(data.case_kind)) return false
  if (typeof data.message !== 'string' || !isStringList(data.helpline_ids)) return false
  if (!isStringList(data.do_today) || !isStringList(data.dont_do)) return false
  if (!isStringList(data.evidence_checklist) || !Array.isArray(data.laws)) return false
  if (!data.laws.every((law) => law && typeof law.ref === 'string'
    && typeof law.plain_explanation === 'string' && typeof law.why_it_fits === 'string')) return false
  if (typeof data.needs_lawyer !== 'boolean' || typeof data.safety_alert !== 'boolean') return false
  if (data.needs_lawyer_reason !== null && typeof data.needs_lawyer_reason !== 'string') return false
  if (typeof data.disclaimer !== 'string') return false
  if (data.document_type !== null && !documentTypes.includes(data.document_type)) return false
  if (data.next_question !== null && !isValidQuestion(data.next_question)) return false
  if (data.draft !== null && (!data.draft || typeof data.draft.title !== 'string' || typeof data.draft.body !== 'string')) return false
  return true
}

// Choice questions need at least one available answer.
function isValidQuestion(question) {
  if (!question || typeof question.field !== 'string' || typeof question.prompt !== 'string') return false
  if (!questionInputs.includes(question.input)) return false
  if (question.input === 'text') return question.options === undefined || isStringList(question.options)
  return isStringList(question.options) && question.options.length > 0
}

// Use sample data only in development; production shows a retryable error instead.
export async function sendChatMessage(messages, language, topic) {
  let response
  try {
    response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, language })
    })
  } catch {
    return useMockOrShowError(messages, language, topic)
  }

  if (!response.ok) return useMockOrShowError(messages, language, topic)
  const data = await response.json().catch(() => null)
  if (!isValidChatResponse(data)) throw new Error('The legal information service returned an invalid response.')
  return data
}

// A short delay makes the local example feel like a real reply.
async function useMockOrShowError(messages, language, topic) {
  if (!import.meta.env.DEV) throw new Error('Service unavailable. Please try again.')
  await new Promise((resolve) => window.setTimeout(resolve, 350))
  return getMockResponse(messages, language, topic)
}

// Suggest a corrected version of spoken text. A connected backend can rewrite it
// with an AI model at POST /api/correct ({ text, language } -> { text }); without
// one, the free in-browser tidy-up is used. source says which one answered.
export async function correctTranscript(text, language) {
  try {
    const response = await fetch('/api/correct', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, language })
    })
    const data = response.ok ? await response.json().catch(() => null) : null
    if (data && typeof data.text === 'string' && data.text.trim()) return { text: data.text.trim(), source: 'ai' }
  } catch {
    // No backend is reachable; fall through to the basic tidy-up.
  }
  return { text: tidyText(text), source: 'basic' }
}
