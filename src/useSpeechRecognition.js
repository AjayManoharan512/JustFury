import { useCallback, useEffect, useRef, useState } from 'react'
import { finishListening, isLocalSupported, startListening, stopListening } from './voice.js'
import { startLevelMeter } from './micLevel.js'

// Speech to text with the browser's built-in Web Speech API. No API key or
// backend is involved. Chrome, Edge and Safari send the audio to their own online
// speech service, so an internet connection is needed.
//
// When that service is missing, blocked, or listens without returning any words,
// the on-device engine in voice.js takes over: it records the microphone and
// turns the audio into text in the browser, a few seconds behind the speaker.

// The browser ends a session by itself after a pause. It is restarted while the
// person still wants to listen, but not for ever when nothing is being said.
const MAX_SILENT_ROUNDS = 3
// Once words have been heard, keep listening through longer pauses.
const MAX_SILENT_ROUNDS_AFTER_SPEECH = 8
const FALLBACK_ERRORS = ['not-allowed', 'audio-capture', 'service-not-allowed', 'network', 'language-not-supported']

function getRecognitionClass() {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

function joinText(first, second) {
  const tail = second.replace(/\s+/g, ' ').trim()
  if (!tail) return first
  if (!first.trim()) return tail
  return /\s$/.test(first) ? first + tail : `${first} ${tail}`
}

// Chrome on Android repeats everything said so far in each final result,
// so only the newest final result is used there. Elsewhere results add up.
function readResults(results) {
  const isAndroid = /android/i.test(navigator.userAgent)
  let finalText = ''
  let interimText = ''
  for (let index = 0; index < results.length; index += 1) {
    const transcript = results[index][0].transcript
    if (!results[index].isFinal) interimText += transcript
    else if (isAndroid) finalText = transcript
    else finalText += transcript
  }
  return { finalText, interimText }
}

export function useSpeechRecognition() {
  const [status, setStatus] = useState('idle') // idle | starting | listening | processing | paused
  const [engine, setEngine] = useState('browser') // browser | device
  const [devicePhase, setDevicePhase] = useState(null)
  const [micLevel, setMicLevel] = useState(null)
  const stopMeterRef = useRef(() => {})
  const [text, setTextState] = useState('')
  const [interimText, setInterimText] = useState('')
  const [errorCode, setErrorCode] = useState('')
  const [permission, setPermission] = useState('unknown') // unknown | prompt | granted | denied

  const recognitionRef = useRef(null)
  const wantListeningRef = useRef(false)
  const endStatusRef = useRef('idle')
  const languageRef = useRef('en-IN')
  const silentRoundsRef = useRef(0)
  // Text confirmed before the current browser session, including the person's edits.
  const baseTextRef = useRef('')
  // Final text of the current browser session, and the part of it already merged into baseTextRef.
  const sessionFinalRef = useRef('')
  const mergedFinalRef = useRef('')
  const hasBrowserTextRef = useRef(false)
  const isDeviceActiveRef = useRef(false)
  const deviceTextRef = useRef('')
  const isSupported = Boolean(getRecognitionClass()) || isLocalSupported()

  // The meter only runs while listening.
  useEffect(() => {
    if (status === 'idle' || status === 'paused') {
      stopMeterRef.current()
      setMicLevel(null)
    }
  }, [status])

  // Show the microphone permission where the browser can report it.
  useEffect(() => {
    let permissionStatus = null
    let isActive = true
    function update() {
      if (isActive && permissionStatus) setPermission(permissionStatus.state)
    }
    navigator.permissions?.query({ name: 'microphone' }).then((result) => {
      permissionStatus = result
      update()
      result.addEventListener?.('change', update)
    }).catch(() => {})
    return () => {
      isActive = false
      permissionStatus?.removeEventListener?.('change', update)
    }
  }, [])

  const getCurrentText = useCallback(() => {
    const sessionFinal = sessionFinalRef.current
    const merged = mergedFinalRef.current
    const unmerged = sessionFinal.startsWith(merged) ? sessionFinal.slice(merged.length) : sessionFinal
    return joinText(baseTextRef.current, unmerged)
  }, [])

  // Fold the current session into the confirmed text before a new session starts.
  const commitSession = useCallback(() => {
    baseTextRef.current = getCurrentText()
    sessionFinalRef.current = ''
    mergedFinalRef.current = ''
    setInterimText('')
    setTextState(baseTextRef.current)
  }, [getCurrentText])

  // Record on the device and show its text as a live preview until it ends.
  const beginDevice = useCallback(() => {
    isDeviceActiveRef.current = true
    deviceTextRef.current = ''
    setEngine('device')
    setStatus('listening')
    startListening(languageRef.current, (sessionText) => {
      deviceTextRef.current = sessionText
      setInterimText(sessionText)
    }, (code) => {
      isDeviceActiveRef.current = false
      wantListeningRef.current = false
      baseTextRef.current = joinText(baseTextRef.current, deviceTextRef.current)
      deviceTextRef.current = ''
      setTextState(baseTextRef.current)
      setInterimText('')
      setDevicePhase(null)
      if (code === 'not-allowed') setPermission('denied')
      if (code !== 'stopped' && code !== 'cancelled') {
        setErrorCode(code)
        setStatus('idle')
      } else setStatus(endStatusRef.current)
    }, (_engine, phase, percent) => setDevicePhase({ phase, percent }), { forceLocal: true })
  }, [])

  const beginSession = useCallback(() => {
    const RecognitionClass = getRecognitionClass()
    const recognition = new RecognitionClass()
    let heardSomething = false
    let fatalError = ''
    recognitionRef.current = recognition

    recognition.lang = languageRef.current
    recognition.continuous = true
    recognition.interimResults = true
    recognition.onstart = () => {
      if (recognitionRef.current !== recognition) return
      setStatus('listening')
      setPermission('granted')
    }
    recognition.onresult = (event) => {
      if (recognitionRef.current !== recognition) return
      heardSomething = true
      hasBrowserTextRef.current = true
      const { finalText, interimText: liveText } = readResults(event.results)
      sessionFinalRef.current = finalText
      setTextState(getCurrentText())
      setInterimText(liveText.trim())
    }
    recognition.onerror = (event) => {
      // Silence and our own stop are handled when the session ends.
      if (event.error === 'no-speech' || event.error === 'aborted') return
      fatalError = event.error
    }
    recognition.onend = () => {
      if (recognitionRef.current !== recognition) return
      recognitionRef.current = null
      commitSession()
      // The browser service failed, or listened without returning any words.
      const hasFailed = fatalError ? FALLBACK_ERRORS.includes(fatalError) : !heardSomething
      if (hasFailed && !hasBrowserTextRef.current && wantListeningRef.current && isLocalSupported()) {
        beginDevice()
        return
      }
      if (fatalError) {
        wantListeningRef.current = false
        if (fatalError === 'not-allowed') setPermission('denied')
        setErrorCode(fatalError)
        setStatus('idle')
        return
      }
      silentRoundsRef.current = heardSomething ? 0 : silentRoundsRef.current + 1
      const silentLimit = hasBrowserTextRef.current ? MAX_SILENT_ROUNDS_AFTER_SPEECH : MAX_SILENT_ROUNDS
      if (wantListeningRef.current && silentRoundsRef.current < silentLimit) {
        try {
          beginSession()
        } catch {
          wantListeningRef.current = false
          setErrorCode('start-failed')
          setStatus('idle')
        }
        return
      }
      if (wantListeningRef.current) setErrorCode('no-speech')
      wantListeningRef.current = false
      setStatus(endStatusRef.current)
    }
    recognition.start()
  }, [beginDevice, commitSession, getCurrentText])

  const start = useCallback((language) => {
    if (!getRecognitionClass() && !isLocalSupported()) {
      setErrorCode('unsupported')
      return
    }
    if (recognitionRef.current || isDeviceActiveRef.current) return
    stopMeterRef.current()
    stopMeterRef.current = startLevelMeter((level, isQuiet) => setMicLevel({ level, isQuiet }))
    languageRef.current = language
    wantListeningRef.current = true
    endStatusRef.current = 'idle'
    silentRoundsRef.current = 0
    hasBrowserTextRef.current = false
    setErrorCode('')
    setEngine('browser')
    if (!getRecognitionClass()) {
      beginDevice()
      return
    }
    setStatus('starting')
    try {
      beginSession()
    } catch {
      wantListeningRef.current = false
      setErrorCode('start-failed')
      setStatus('idle')
    }
  }, [beginDevice, beginSession])

  // The Web Speech API has no pause, so pausing ends the session and keeps the
  // text; resuming starts a new session that adds to it.
  const endListening = useCallback((nextStatus) => {
    wantListeningRef.current = false
    endStatusRef.current = nextStatus
    stopMeterRef.current()
    setMicLevel(null)
    if (isDeviceActiveRef.current) {
      setStatus('processing')
      finishListening()
      return
    }
    const recognition = recognitionRef.current
    if (!recognition) {
      setStatus(nextStatus)
      return
    }
    try {
      recognition.stop()
    } catch {
      recognitionRef.current = null
      commitSession()
      setStatus(nextStatus)
    }
  }, [commitSession])

  const stop = useCallback(() => endListening('idle'), [endListening])
  const pause = useCallback(() => endListening('paused'), [endListening])

  // Typing in the text box replaces the confirmed text; later speech is added after it.
  const setText = useCallback((value) => {
    baseTextRef.current = value
    mergedFinalRef.current = sessionFinalRef.current
    setTextState(value)
  }, [])

  const clear = useCallback(() => {
    setText('')
    setInterimText('')
    setErrorCode('')
  }, [setText])

  // Release the microphone when the screen closes.
  useEffect(() => () => {
    wantListeningRef.current = false
    const recognition = recognitionRef.current
    recognitionRef.current = null
    stopMeterRef.current()
    if (isDeviceActiveRef.current) stopListening()
    try {
      recognition?.abort()
    } catch {
      // The session had already ended.
    }
  }, [])

  return { isSupported, status, engine, devicePhase, micLevel, text, interimText, errorCode, permission, start, stop, pause, setText, clear }
}
