import { text } from './text.js'

const scenarios = {
  stalking: {
    id: 'online-stalking',
    caseKind: 'criminal',
    helplines: ['112', '1930'],
    questions: [
      { field: 'repeated_contact', prompt: 'Is someone contacting or monitoring you after you asked them to stop?', input: 'yes_no', options: ['Yes', 'No'] },
      { field: 'evidence', prompt: 'What have you saved so far?', input: 'single_choice', options: ['Screenshots', 'Profile links or usernames', 'Dates and times', 'Nothing yet'] },
      { field: 'immediate_danger', prompt: 'Do you feel in immediate danger right now?', input: 'yes_no', options: ['Yes', 'No'] }
    ],
    message: 'Repeated unwanted online contact may need attention. The next steps depend on your specific situation.',
    actions: ['Save messages, profile links, dates and screenshots.', 'Use platform reporting or blocking tools if it is safe.', 'Write a short timeline while events are fresh.'],
    avoid: ['Do not delete original messages or files.', 'Do not meet or confront someone if you feel unsafe.'],
    evidence: ['Screenshots with dates visible', 'Profile URLs, usernames and platform details', 'A dated timeline of contact or threats', 'Copies of reports made to the platform'],
    documentType: 'police_complaint',
    draftTitle: 'Online stalking complaint',
    draft: 'To\nThe Station House Officer\n[Police Station]\n\nSubject: Request to record repeated online contact\n\nI, [Your name], wish to report repeated online contact or monitoring. The contact continued after I indicated it was unwanted. I have kept available messages, account details and screenshots. Please record this information and advise me about appropriate next steps.\n\nName: [Your name]\nDate: [Date]'
  },
  deposit: {
    id: 'security-deposit',
    caseKind: 'civil',
    helplines: ['15100'],
    questions: [
      { field: 'deposit_amount', prompt: 'How much was the deposit, and when was it due back?', input: 'text' },
      { field: 'tenancy_status', prompt: 'Has the tenancy ended and have you returned the keys?', input: 'yes_no', options: ['Yes', 'No'] },
      { field: 'deposit_evidence', prompt: 'Which records do you have?', input: 'single_choice', options: ['Rental agreement', 'Payment proof', 'Messages with the landlord', 'Move-out photos', 'Nothing yet'] }
    ],
    message: 'A security deposit dispute is usually a civil matter. Your agreement and local rules affect the available options.',
    actions: ['Send a calm written request for the deposit with a reasonable response date.', 'Keep messages and payment records.'],
    avoid: ['Do not send threats or share private information publicly.'],
    evidence: ['Rental agreement and deposit terms', 'Bank transfer receipt or other payment proof', 'Move-in and move-out photos', 'Messages about the deposit and key return'],
    documentType: 'legal_notice',
    draftTitle: 'Security deposit request',
    draft: 'To\n[Landlord or Property Manager]\n\nSubject: Request for return of security deposit\n\nI rented a property under an agreement and paid a security deposit. The tenancy has ended. Please return the outstanding deposit or provide an itemised explanation with supporting documents for any proposed deduction.\n\nName: [Your name]\nDate: [Date]'
  }
}

// Add a visible placeholder to sample text until Tamil translations are reviewed.
function addTamilPlaceholder(response) {
  if (response.language !== 'ta') return response
  const tamilResponse = { ...response }
  const prefixText = (value) => `TODO-TA ${value}`
  tamilResponse.message = prefixText(response.message)
  tamilResponse.disclaimer = prefixText(response.disclaimer)
  tamilResponse.do_today = response.do_today.map(prefixText)
  tamilResponse.dont_do = response.dont_do.map(prefixText)
  tamilResponse.evidence_checklist = response.evidence_checklist.map(prefixText)
  if (response.needs_lawyer_reason) tamilResponse.needs_lawyer_reason = prefixText(response.needs_lawyer_reason)
  if (response.next_question) {
    tamilResponse.next_question = {
      ...response.next_question,
      prompt: prefixText(response.next_question.prompt),
      options: response.next_question.options?.map(prefixText)
    }
  }
  if (response.draft) tamilResponse.draft = { title: prefixText(response.draft.title), body: prefixText(response.draft.body) }
  return tamilResponse
}
// Return one follow-up question at a time, then a sample result.
export function getMockResponse(messages, language, topic) {
  const userMessages = messages.filter((message) => message.role === 'user')
  const firstAnswer = (userMessages[0]?.content || '').toLowerCase()
  let scenarioName = ''
  if (topic === 'stalking' || /stalk|harass|threat|online|cyber|instagram/.test(firstAnswer)) scenarioName = 'stalking'
  if (topic === 'deposit' || /deposit|security|landlord|rental|tenant|rent/.test(firstAnswer)) scenarioName = 'deposit'
  const scenario = scenarios[scenarioName]
  const disclaimer = text.en.common.disclaimer

  if (!scenario) return addTamilPlaceholder({
    type: 'info', language, scenario_id: 'not-covered', case_kind: 'unknown',
    message: 'I could not match this to the sample situations. A local lawyer or District Legal Services Authority can help.',
    next_question: null, helpline_ids: ['15100'], do_today: [], dont_do: [], laws: [],
    evidence_checklist: [], document_type: null, draft: null,
    needs_lawyer: true, needs_lawyer_reason: 'This topic is outside the available examples.',
    safety_alert: false, disclaimer
  })

  const questionIndex = userMessages.length - 1
  const safetyAnswer = (userMessages[3]?.content || '').toLowerCase()
  const isSafetyAlert = scenarioName === 'stalking' && (safetyAnswer.includes('yes') || safetyAnswer.includes('ஆம்'))
  if (questionIndex < scenario.questions.length) return addTamilPlaceholder({
    type: 'question', language, scenario_id: scenario.id, case_kind: scenario.caseKind,
    message: 'Thanks for sharing. I have one more question.', next_question: scenario.questions[questionIndex],
    helpline_ids: [], do_today: [], dont_do: [], laws: [], evidence_checklist: [],
    document_type: null, draft: null, needs_lawyer: false,
    needs_lawyer_reason: null, safety_alert: false, disclaimer
  })

  return addTamilPlaceholder({
    type: isSafetyAlert ? 'safety' : 'result', language, scenario_id: scenario.id, case_kind: scenario.caseKind,
    message: scenario.message, next_question: null, helpline_ids: scenario.helplines,
    do_today: scenario.actions, dont_do: scenario.avoid, laws: [], evidence_checklist: scenario.evidence,
    document_type: scenario.documentType,
    draft: { title: scenario.draftTitle, body: scenario.draft }, needs_lawyer: true,
    needs_lawyer_reason: 'A lawyer can review the details and explain your options.',
    safety_alert: isSafetyAlert, disclaimer
  })
}
