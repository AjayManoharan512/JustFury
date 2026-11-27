import { startListening, stopListening } from './voice.js'

// Keep speech recognition controls together while App owns every piece of state.
export function createVoiceActions({ state, setters, navigate, onSend }) {
  function handleVoiceError(errorCode) {
    setters.setIsListening(false)
    if (errorCode === 'stopped') return
    if (errorCode === 'unsupported') {
      setters.setVoiceError(state.labels.voice.unavailable)
      return
    }
    if (errorCode === 'not-allowed') {
      setters.setVoiceError(state.labels.voice.microphoneBlocked)
      return
    }
    if (errorCode === 'audio-capture') {
      setters.setVoiceError(state.labels.voice.noMicrophone)
      return
    }
    if (errorCode === 'service-not-allowed') {
      setters.setVoiceError(state.labels.voice.speechServiceUnavailable)
      return
    }
    if (errorCode === 'network') {
      setters.setVoiceError(state.labels.voice.speechNetworkError)
      return
    }
    if (errorCode === 'language-not-supported') {
      setters.setVoiceError(state.labels.voice.languageNotSupported)
      return
    }
    if (errorCode === 'no-speech') {
      setters.setVoiceError(state.labels.voice.nothingHeard)
      return
    }
    if (errorCode === 'start-failed') {
      setters.setVoiceError(state.labels.voice.startFailed)
      return
    }
    setters.setVoiceError(state.labels.voice.voiceError)
  }

  function handleStartListening(appendTranscript = false) {
    const earlierText = appendTranscript ? state.voiceTranscript.trim() : ''
    setters.setVoiceError('')
    setters.setIsListening(true)
    const languageCode = state.language === 'ta' ? 'ta-IN' : 'en-IN'
    startListening(languageCode, (spokenText) => {
      setters.setVoiceTranscript([earlierText, spokenText].filter(Boolean).join(' '))
    }, handleVoiceError)
  }

  function handleOpenSpeaking(returnPath, appendTranscript = false) {
    setters.setVoiceReturnPath(returnPath)
    if (!appendTranscript) setters.setVoiceTranscript('')
    setters.setVoiceError('')
    navigate('/speaking')
    if (state.voiceNoticeAccepted) handleStartListening(appendTranscript)
    else setters.setShowVoiceNotice(true)
  }

  function handleAcceptVoiceNotice() {
    setters.setVoiceNoticeAccepted(true)
    setters.setShowVoiceNotice(false)
    handleStartListening()
  }

  function handleStopSpeaking() {
    stopListening()
    setters.setIsListening(false)
    if (!state.voiceTranscript.trim()) {
      setters.setVoiceError(state.labels.voice.nothingHeard)
      return
    }
    setters.setVoiceError('')
    navigate('/check-voice')
  }

  function handleTypeInstead() {
    stopListening()
    setters.setIsListening(false)
    setters.setVoiceError('')
    navigate('/check-voice')
  }

  function handleSpeakingBack() {
    stopListening()
    setters.setIsListening(false)
    setters.setShowVoiceNotice(false)
    navigate(state.voiceReturnPath)
  }

  function handleTranscriptBack() {
    stopListening()
    setters.setIsListening(false)
    navigate('/speaking')
  }

  function handleToggleListening() {
    if (state.isListening) {
      stopListening()
      setters.setIsListening(false)
    } else {
      handleStartListening(true)
    }
  }

  return {
    onOpenSpeaking: handleOpenSpeaking,
    onAcceptVoiceNotice: handleAcceptVoiceNotice,
    onStopSpeaking: handleStopSpeaking,
    onTypeInstead: handleTypeInstead,
    onSpeakingBack: handleSpeakingBack,
    onTranscriptBack: handleTranscriptBack,
    onToggleListening: handleToggleListening,
    onSpeakAgain: () => handleOpenSpeaking('/check-voice', true),
    onTranscriptContinue: () => onSend(state.voiceTranscript)
  }
}
