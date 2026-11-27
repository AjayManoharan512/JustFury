import { sendChatMessage } from './api.js'

// Keep intake actions together while App owns the in-memory state.
export function createCaseActions({ state, setters, navigate, stopListening }) {
  function clearCaseData() {
    stopListening()
    setters.setSelectedTopic('')
    setters.setMessages([])
    setters.setResponse(null)
    setters.setDraftBody('')
    setters.setInputValue('')
    setters.setPendingAnswer('')
    setters.setYourName('')
    setters.setDestination('')
    setters.setCheckedEvidence([])
    setters.setEvidenceNotes('')
    setters.setCopyMessage('')
    setters.setErrorMessage('')
    setters.setVoiceTranscript('')
    setters.setIsListening(false)
    setters.setVoiceError('')
    setters.setVoiceStatus(null)
    setters.setShowVoiceNotice(false)
  }

  function handleChooseTopic(topic) {
    clearCaseData()
    setters.setSelectedTopic(topic)
    navigate('/chat')
  }

  // Keep the chosen topic separate so the request follows the API contract.
  async function handleSendClick(answer) {
    if (!answer.trim()) return
    const nextMessages = [...state.messages, { role: 'user', content: answer }]
    setters.setIsLoading(true)
    setters.setErrorMessage('')
    setters.setPendingAnswer(answer)
    try {
      const nextResponse = await sendChatMessage(nextMessages, state.language, state.selectedTopic)
      setters.setMessages([...nextMessages, { role: 'assistant', content: nextResponse.message }])
      setters.setResponse(nextResponse)
      setters.setDraftBody(nextResponse.draft?.body || '')
      setters.setInputValue('')
      setters.setPendingAnswer('')
      if (nextResponse.type === 'question') navigate('/chat')
      if (nextResponse.type === 'info') navigate('/info')
      if (['result', 'safety', 'draft'].includes(nextResponse.type)) navigate('/result')
    } catch {
      setters.setErrorMessage(state.labels.chat.error)
    } finally {
      setters.setIsLoading(false)
    }
  }

  function handleRetryClick() {
    if (state.pendingAnswer) handleSendClick(state.pendingAnswer)
  }

  function handleQuickExit() {
    clearCaseData()
    setters.setIsLoading(false)
    setters.setLanguage('en')
    setters.setVoiceNoticeAccepted(false)
    setters.setVoiceReturnPath('/')
    window.location.assign('https://www.google.com')
  }

  return {
    onChooseTopic: handleChooseTopic,
    onInfoBack: clearCaseData,
    onSend: handleSendClick,
    onRetry: handleRetryClick,
    onQuickExit: handleQuickExit
  }
}
