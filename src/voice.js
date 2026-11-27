let activeRecognition = null

// Check for the speech service provided by the current browser.
export function isVoiceSupported() {
  if (typeof window === 'undefined') return false
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
}

// Start one speech session and return interim text while the person is speaking.
export function startListening(languageCode, onText, onError) {
  stopListening()
  if (!isVoiceSupported()) {
    onError('unsupported')
    return
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
  let recognition
  try {
    recognition = new SpeechRecognition()
  } catch {
    onError('start-failed')
    return
  }
  let didFail = false

  recognition.lang = languageCode
  recognition.continuous = false
  recognition.interimResults = true
  recognition.onresult = (event) => {
    let transcript = ''
    for (let index = 0; index < event.results.length; index += 1) {
      transcript += event.results[index][0].transcript
    }
    onText(transcript.trim())
  }
  recognition.onerror = (event) => {
    didFail = true
    onError(event.error)
  }
  recognition.onend = () => {
    if (activeRecognition !== recognition) return
    activeRecognition = null
    if (!didFail) onError('stopped')
  }

  activeRecognition = recognition
  try {
    recognition.start()
  } catch (error) {
    activeRecognition = null
    onError(error.name === 'NotAllowedError' ? 'not-allowed' : 'start-failed')
  }
}

// Stop the active session without keeping any audio outside the browser.
export function stopListening() {
  if (!activeRecognition) return
  const recognition = activeRecognition
  activeRecognition = null
  try {
    recognition.stop()
  } catch {
    try {
      recognition.abort()
    } catch {
      return
    }
  }
}
