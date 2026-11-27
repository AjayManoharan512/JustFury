import { text } from './text.js'
import { civilQuestions, criminalQuestions, scenarios, sharedText } from './scenarios.js'

// Local sample responder. It follows the same response contract as the backend
// and covers the common criminal and civil problems listed in scenarios.js.

function countKeywordHits(scenario, content) {
  const pattern = new RegExp(scenario.keywords.source, 'gi')
  return new Set((content.match(pattern) || []).map((hit) => hit.toLowerCase())).size
}

function findBestMatch(candidates, content) {
  let best = null
  let bestHits = 0
  for (const scenario of candidates) {
    const hits = countKeywordHits(scenario, content)
    if (hits > bestHits) {
      best = scenario
      bestHits = hits
    }
  }
  return best
}

// Work out which problem the person is describing. The first answer is their
// description; the second can be a choice from the list of problem types.
function findScenario(userMessages, topic) {
  for (let index = 0; index < Math.min(userMessages.length, 2); index += 1) {
    const content = userMessages[index].content.trim()
    const chosen = scenarios.find((scenario) => scenario.name.includes(content))
    if (chosen) return { scenario: chosen, decidedAt: index }

    const topicScenarios = scenarios.filter((scenario) => scenario.topic === topic && topic !== 'other')
    const match = findBestMatch(topicScenarios, content) || findBestMatch(scenarios, content)
    if (match) return { scenario: match, decidedAt: index }
    if (index === 0 && topicScenarios.length > 0) return { scenario: topicScenarios[0], decidedAt: index }
  }
  return null
}

function buildQuestion(question, pick) {
  return {
    field: question.field,
    prompt: pick(question.prompt),
    input: question.input,
    options: question.options?.map(pick)
  }
}

function buildDraft(scenario, details, pick) {
  const template = scenario.kind === 'criminal' ? sharedText.policeDraft : sharedText.noticeDraft
  const body = pick(template)
    .replace('{subject}', pick(scenario.subject))
    .replace('{body}', pick(scenario.body))
    .replace('{recipient}', scenario.recipient || '[Recipient]')
    .replace('{details}', details)
  return { title: pick(scenario.subject), body }
}

// Return one follow-up question at a time, then the next steps for the problem.
export function getMockResponse(messages, language, topic) {
  const pick = (pair) => (language === 'ta' ? pair[1] : pair[0])
  const userMessages = messages.filter((message) => message.role === 'user')
  const disclaimer = text[language]?.common.disclaimer || text.en.common.disclaimer
  const empty = {
    language, next_question: null, helpline_ids: [], do_today: [], dont_do: [], laws: [],
    evidence_checklist: [], document_type: null, draft: null, needs_lawyer: false,
    needs_lawyer_reason: null, safety_alert: false, disclaimer
  }
  const found = findScenario(userMessages, topic)

  if (!found && userMessages.length < 2) {
    return {
      ...empty, type: 'question', scenario_id: 'choose-category', case_kind: 'unknown',
      message: pick(sharedText.chooseCategory),
      next_question: {
        field: 'category',
        prompt: pick(sharedText.chooseCategory),
        input: 'single_choice',
        options: [...scenarios.map((scenario) => pick(scenario.name)), pick(sharedText.somethingElse)]
      }
    }
  }
  if (!found) {
    return {
      ...empty, type: 'info', scenario_id: 'not-covered', case_kind: 'unknown',
      message: pick(sharedText.notCovered), helpline_ids: ['15100'],
      needs_lawyer: true, needs_lawyer_reason: pick(sharedText.notCoveredReason)
    }
  }

  const { scenario, decidedAt } = found
  const isCriminal = scenario.kind === 'criminal'
  const questions = isCriminal ? criminalQuestions : civilQuestions
  const answers = userMessages.slice(decidedAt + 1).map((message) => message.content)
  if (answers.length < questions.length) {
    return {
      ...empty, type: 'question', scenario_id: scenario.id, case_kind: scenario.kind,
      message: pick(sharedText.moreQuestion),
      next_question: buildQuestion(questions[answers.length], pick)
    }
  }

  const dangerIndex = questions.findIndex((question) => question.field === 'immediate_danger')
  const dangerAnswer = (answers[dangerIndex] || '').toLowerCase()
  const isSafetyAlert = dangerAnswer.includes('yes') || dangerAnswer.includes('ஆம்')
  const details = [
    `${pick(sharedText.whatHappened)} ${userMessages[0].content.trim()}`,
    `${pick(isCriminal ? sharedText.whenWhere : sharedText.amountSince)} ${answers[0].trim()}`
  ].join('\n')

  return {
    ...empty,
    type: isSafetyAlert ? 'safety' : 'result',
    scenario_id: scenario.id,
    case_kind: scenario.kind,
    message: pick(scenario.message),
    helpline_ids: scenario.helplines,
    do_today: scenario.actions.map(pick),
    dont_do: scenario.avoid.map(pick),
    evidence_checklist: scenario.evidence.map(pick),
    document_type: isCriminal ? 'police_complaint' : 'legal_notice',
    draft: buildDraft(scenario, details, pick),
    needs_lawyer: true,
    needs_lawyer_reason: pick(sharedText.lawyerReason),
    safety_alert: isSafetyAlert
  }
}
