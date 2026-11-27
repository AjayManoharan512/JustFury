import { changeListeningLanguage, finishListening, startListening, stopListening } from './voice.js'
import { startLevelMeter } from './micLevel.js'

// Text that was already on screen when the current listening session started.
let earlierText = ''
let stopMeter = () => {}

function getLanguageCode(language) {
  return language === 'ta' ? 'ta-IN' : 'en-IN'
}

// Keep speech recognition controls together while App owns every piece of state.
export function createVoiceActions({ state, setters, navigate, onSend }) {
  function handleVoiceEnd(errorCode) {
    const messages = {
      unsupported: state.labels.voice.unavailable,
      'not-allowed': state.labels.voice.microphoneBlocked,
      'audio-capture': state.labels.voice.noMicrophone,
      'service-not-allowed': state.labels.voice.speechServiceUnavailable,
      network: state.labels.voice.speechNetworkError,
      'language-not-supported': state.labels.voice.languageNotSupported,
      'no-speech': state.labels.voice.nothingHeard,
      'start-failed': state.labels.voice.startFailed,
      'model-failed': state.labels.voice.modelFailed
    }
    stopMeter()
    setters.setMicLevel(null)
    setters.setIsListening(false)
    setters.setVoiceStatus(null)
    if (errorCode === 'stopped') return
    setters.setVoiceError(messages[errorCode] || state.labels.voice.voiceError)
  }

  function handleStartListening(appendTranscript = false) {
    earlierText = appendTranscript ? state.voiceTranscript.trim() : ''
    const startingText = earlierText
    setters.setVoiceError('')
    setters.setVoiceStatus(null)
    setters.setIsListening(true)
    stopMeter()
    stopMeter = startLevelMeter((level, isQuiet) => setters.setMicLevel({ level, isQuiet }))
    startListening(getLanguageCode(state.language), (spokenText) => {
      setters.setVoiceTranscript([startingText, spokenText].filter(Boolean).join(' '))
    }, handleVoiceEnd, (engine, phase, percent) => {
      setters.setVoiceStatus({ engine, phase, percent })
    })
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
    handleStartListening(Boolean(state.voiceTranscript.trim()))
  }

  // Wait for the last words before moving on to the transcript check.
  async function handleStopSpeaking() {
    stopMeter()
    setters.setMicLevel(null)
    setters.setIsListening(false)
    const result = await finishListening()
    if (result?.code === 'cancelled') return
    let finalText = state.voiceTranscript.trim()
    if (result) finalText = [earlierText, result.text].filter(Boolean).join(' ')
    if (!finalText) {
      if (!result || ['stopped', 'no-speech'].includes(result.code)) setters.setVoiceError(state.labels.voice.nothingHeard)
      return
    }
    setters.setVoiceTranscript(finalText)
    setters.setVoiceError('')
    navigate('/check-voice')
  }

  function handleTypeInstead() {
    stopMeter()
    setters.setMicLevel(null)
    stopListening()
    setters.setIsListening(false)
    setters.setVoiceStatus(null)
    setters.setVoiceError('')
    navigate('/check-voice')
  }

  function handleSpeakingBack() {
    stopMeter()
    setters.setMicLevel(null)
    stopListening()
    setters.setIsListening(false)
    setters.setVoiceStatus(null)
    setters.setShowVoiceNotice(false)
    navigate(state.voiceReturnPath)
  }

  function handleTranscriptBack() {
    stopMeter()
    setters.setMicLevel(null)
    stopListening()
    setters.setIsListening(false)
    setters.setVoiceStatus(null)
    navigate('/speaking')
  }

  function handleToggleListening() {
    if (state.isListening) {
      stopMeter()
      setters.setMicLevel(null)
      setters.setIsListening(false)
      finishListening()
    } else {
      handleStartListening(true)
    }
  }

  // The browser speech service listens in one language at a time.
  function handleLanguageChanged() {
    if (!state.isListening) return
    if (!changeListeningLanguage(getLanguageCode(state.language))) handleStartListening(true)
  }

  return {
    onOpenSpeaking: handleOpenSpeaking,
    onAcceptVoiceNotice: handleAcceptVoiceNotice,
    onStopSpeaking: handleStopSpeaking,
    onTypeInstead: handleTypeInstead,
    onSpeakingBack: handleSpeakingBack,
    onTranscriptBack: handleTranscriptBack,
    onToggleListening: handleToggleListening,
    onLanguageChanged: handleLanguageChanged,
    onSpeakAgain: () => handleOpenSpeaking('/check-voice', true),
    onStopMeter: () => stopMeter(),
    onTranscriptContinue: () => onSend(state.voiceTranscript)
  }
}
