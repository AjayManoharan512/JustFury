// Speech to text has two engines:
// 1. "browser": the browser's own speech service, which shows words live.
// 2. "local": the microphone is recorded and a speech model running on this
//    device turns it into text after the person stops. It is used when the
//    browser has no speech service, or blocks it, or cannot reach it.

// The browser ends a speech session on its own after a pause or a time limit,
// so the browser engine restarts it until the person stops.
const MAX_SILENT_ROUNDS = 3
// Once words have been heard, keep listening through longer pauses.
const MAX_SILENT_ROUNDS_AFTER_SPEECH = 8
const MAX_RECORDING_MS = 3 * 60 * 1000
const FALLBACK_ERRORS = ['not-allowed', 'audio-capture', 'service-not-allowed', 'network', 'language-not-supported']
const LOCAL_MODELS = {
  ta: import.meta.env.VITE_SPEECH_MODEL_TA || 'Xenova/whisper-base',
  en: import.meta.env.VITE_SPEECH_MODEL_EN || 'Xenova/whisper-base'
}
// A smaller, faster model keeps the live preview close to real time; the final text uses the models above.
const PREVIEW_MODEL = import.meta.env.VITE_SPEECH_PREVIEW_MODEL || 'Xenova/whisper-tiny'
const LOCAL_LANGUAGES = { ta: 'tamil', en: 'english', hi: 'hindi', te: 'telugu', ml: 'malayalam', kn: 'kannada' }
// While recording, the audio so far is turned into text this often so words show up as a live preview.
const PREVIEW_INTERVAL_MS = 500
const SILENCE_PEAK = 0.004
const MAX_GAIN = 12
// The preview is cut into phrases at pauses, so a sentence is never split mid-word.
const FRAME_SAMPLES = 320 // 20 ms at 16 kHz
const PAUSE_FRAMES = 20 // 0.4 seconds of quiet counts as a pause
const MIN_SPEECH_FRAMES = 15 // at least 0.3 seconds of speech is worth transcribing
const PREVIEW_FORCE_SAMPLES = 15 * 16000 // without any pause, cut after 15 seconds
const PREVIEW_MAX_SAMPLES = 25 * 16000

let activeSession = null
let preferLocal = false
let worker = null
let modelPercent = 0
let nextJobId = 1
const jobs = new Map()

function getBrowserRecognition() {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

export function isLocalSupported() {
  if (typeof window === 'undefined') return false
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  return Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder && window.Worker && AudioContextClass)
}

// Voice input works when either engine can run in this browser.
export function isVoiceSupported() {
  return Boolean(getBrowserRecognition()) || isLocalSupported()
}

// Chrome on Android repeats everything said so far in each new result,
// so only the newest result is used there.
function readTranscript(results) {
  const isAndroid = typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent)
  if (isAndroid) return results.length ? results[results.length - 1][0].transcript : ''
  let transcript = ''
  for (let index = 0; index < results.length; index += 1) {
    transcript += results[index][0].transcript
  }
  return transcript
}

function joinText(...parts) {
  return parts.map((part) => part.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' ')
}

function getLanguageKey(languageCode) {
  const key = languageCode.slice(0, 2).toLowerCase()
  return LOCAL_LANGUAGES[key] ? key : 'en'
}

function getLocalModel(languageKey) {
  return LOCAL_MODELS[languageKey] || LOCAL_MODELS.ta
}

function getPreviewModel() {
  return PREVIEW_MODEL
}

function getWorker() {
  if (worker) return worker
  worker = new Worker(new URL('./whisperWorker.js', import.meta.url), { type: 'module' })
  worker.onmessage = (event) => {
    const message = event.data
    if (message.type === 'progress') {
      modelPercent = message.percent
      for (const job of jobs.values()) job.onStatus('loading', modelPercent)
      return
    }
    const job = jobs.get(message.id)
    if (!job) return
    if (message.type === 'transcribing') job.onStatus('transcribing', 100)
    if (message.type === 'result') {
      jobs.delete(message.id)
      job.resolve(message.text)
    }
    if (message.type === 'failed') {
      jobs.delete(message.id)
      job.reject(new Error(message.message))
    }
  }
  worker.onerror = () => {
    for (const job of jobs.values()) job.reject(new Error('worker-failed'))
    jobs.clear()
    worker = null
  }
  return worker
}

function transcribeLocally(audio, languageKey, onStatus, model = getLocalModel(languageKey)) {
  return new Promise((resolve, reject) => {
    const id = nextJobId
    nextJobId += 1
    jobs.set(id, { resolve, reject, onStatus })
    getWorker().postMessage({
      type: 'transcribe', id, audio, model, language: LOCAL_LANGUAGES[languageKey]
    }, [audio.buffer])
  })
}

// Convert the recording to the single-channel 16 kHz samples the model expects.
async function decodeRecording(blob) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  const audioContext = new AudioContextClass({ sampleRate: 16000 })
  try {
    const decoded = await audioContext.decodeAudioData(await blob.arrayBuffer())
    const samples = new Float32Array(decoded.length)
    for (let channel = 0; channel < decoded.numberOfChannels; channel += 1) {
      const data = decoded.getChannelData(channel)
      for (let index = 0; index < data.length; index += 1) samples[index] += data[index] / decoded.numberOfChannels
    }
    return boostQuietAudio(samples)
  } finally {
    audioContext.close().catch(() => {})
  }
}

// Many laptop and headset microphones record very quietly. Raise quiet speech to
// a normal level so the speech model can hear it; leave near-silence alone.
function boostQuietAudio(samples) {
  let peak = 0
  for (let index = 0; index < samples.length; index += 1) {
    const level = Math.abs(samples[index])
    if (level > peak) peak = level
  }
  if (peak < SILENCE_PEAK || peak >= 0.5) return samples
  const gain = Math.min(MAX_GAIN, 0.6 / peak)
  for (let index = 0; index < samples.length; index += 1) samples[index] *= gain
  return samples
}

function isSilent(samples) {
  let peak = 0
  for (let index = 0; index < samples.length; index += 1) {
    const level = Math.abs(samples[index])
    if (level > peak) peak = level
  }
  return peak < SILENCE_PEAK
}

// Measure loudness in 20 ms frames and work out which frames hold speech.
// Speech stands well above the background hiss, whatever the microphone level.
function measureSpeech(samples) {
  const frameCount = Math.floor(samples.length / FRAME_SAMPLES)
  const loudness = new Float32Array(frameCount)
  for (let frame = 0; frame < frameCount; frame += 1) {
    let sum = 0
    const start = frame * FRAME_SAMPLES
    for (let index = start; index < start + FRAME_SAMPLES; index += 1) sum += samples[index] * samples[index]
    loudness[frame] = Math.sqrt(sum / FRAME_SAMPLES)
  }
  const sorted = Array.from(loudness).sort((first, second) => first - second)
  const background = sorted[Math.floor(frameCount * 0.2)] || 0
  const loudest = sorted[frameCount - 1] || 0
  const threshold = Math.max(0.008, background * 2.5, loudest * 0.08)
  return { frameCount, isSpeech: (frame) => loudness[frame] > threshold }
}

// Keep the speech and a short margin around it, and drop long quiet stretches.
// The speech model tends to invent words when it is given silence or hiss.
function removeSilence(samples) {
  const { frameCount, isSpeech } = measureSpeech(samples)
  const keep = new Uint8Array(frameCount)
  let speechFrames = 0
  for (let frame = 0; frame < frameCount; frame += 1) {
    if (!isSpeech(frame)) continue
    speechFrames += 1
    const from = Math.max(0, frame - PAUSE_FRAMES)
    const to = Math.min(frameCount - 1, frame + PAUSE_FRAMES)
    for (let near = from; near <= to; near += 1) keep[near] = 1
  }
  if (speechFrames < MIN_SPEECH_FRAMES) return new Float32Array(0)
  let keptFrames = 0
  for (let frame = 0; frame < frameCount; frame += 1) keptFrames += keep[frame]
  const trimmed = new Float32Array(keptFrames * FRAME_SAMPLES)
  let offset = 0
  for (let frame = 0; frame < frameCount; frame += 1) {
    if (!keep[frame]) continue
    trimmed.set(samples.subarray(frame * FRAME_SAMPLES, (frame + 1) * FRAME_SAMPLES), offset)
    offset += FRAME_SAMPLES
  }
  return trimmed
}

// Look at audio that has not been previewed yet and decide what to do with it.
// Returns how many samples to take and whether they contain speech, or null to
// wait for more audio because the person is still in the middle of a phrase.
function findPhrase(samples) {
  const { frameCount, isSpeech } = measureSpeech(samples.subarray(0, Math.min(samples.length, PREVIEW_MAX_SAMPLES)))
  if (frameCount < PAUSE_FRAMES) return null

  // Find the last pause that has speech before it, and cut in the middle of it.
  let speechFrames = 0
  let quietRun = 0
  let cutFrame = -1
  let speechBeforeCut = 0
  for (let frame = 0; frame < frameCount; frame += 1) {
    if (isSpeech(frame)) {
      speechFrames += 1
      quietRun = 0
    } else {
      quietRun += 1
      if (quietRun >= PAUSE_FRAMES && speechFrames >= MIN_SPEECH_FRAMES) {
        cutFrame = frame - Math.floor(quietRun / 2)
        speechBeforeCut = speechFrames
      }
    }
  }
  if (speechFrames < MIN_SPEECH_FRAMES) {
    // Only background noise so far: skip it, but keep the last moment in case speech is starting.
    const keep = PAUSE_FRAMES * FRAME_SAMPLES
    return frameCount * FRAME_SAMPLES > keep * 2 ? { length: frameCount * FRAME_SAMPLES - keep, hasSpeech: false } : null
  }
  if (cutFrame > 0) return { length: cutFrame * FRAME_SAMPLES, hasSpeech: speechBeforeCut >= MIN_SPEECH_FRAMES }
  if (samples.length >= PREVIEW_FORCE_SAMPLES) return { length: frameCount * FRAME_SAMPLES, hasSpeech: true }
  return null
}

// The model writes notes such as [BLANK_AUDIO] or (music) for non-speech sound.
function cleanLocalText(value) {
  return value.replace(/\[[^\]]*\]|\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim()
}

// Start listening. onText receives everything heard so far in this session.
// onEnd receives 'stopped' when listening ends normally, or an error code.
// onStatus receives the engine ('browser' or 'local'), a phase
// ('listening', 'loading' or 'transcribing') and a model download percentage.
// options.forceLocal skips the browser speech service and records on the device.
export function startListening(languageCode, onText, onEnd, onStatus = () => {}, options = {}) {
  stopListening()
  if (!isVoiceSupported()) {
    onEnd('unsupported')
    return
  }

  const BrowserRecognition = getBrowserRecognition()
  const session = {
    engine: 'browser',
    languageCode,
    keepGoing: true,
    discarded: false,
    committedText: '',
    liveText: '',
    silentRounds: 0,
    hasBrowserText: false,
    backup: null,
    waiters: [],
    stopEngine: () => {},
    abortEngine: () => {}
  }

  function finish(code) {
    if (session.discarded) return
    session.discarded = true
    if (activeSession === session) activeSession = null
    if (session.backup) cancelRecording(session.backup)
    const result = { text: joinText(session.committedText, session.liveText), code }
    onEnd(code)
    session.waiters.forEach((resolve) => resolve(result))
  }

  // --- On-device engine: record the microphone, then turn the audio into text ---

  session.cancelBackup = () => {
    if (session.backup) cancelRecording(session.backup)
    session.backup = null
  }

  function cancelRecording(recording) {
    recording.cancelled = true
    window.clearTimeout(recording.timeLimit)
    window.clearInterval(recording.previewTimer)
    if (recording.recorder && recording.recorder.state !== 'inactive') recording.recorder.stop()
    recording.stream?.getTracks().forEach((track) => track.stop())
  }

  async function transcribeRecording(recording) {
    const reportStatus = (phase, percent) => {
      if (!session.discarded) onStatus('local', phase, percent)
    }
    try {
      reportStatus('loading', modelPercent)
      const samples = await decodeRecording(new Blob(recording.chunks, { type: recording.recorder.mimeType }))
      let spokenText = ''
      const speechOnly = isSilent(samples) ? samples.subarray(0, 0) : removeSilence(samples)
      if (speechOnly.length > 0) spokenText = cleanLocalText(await transcribeLocally(speechOnly, getLanguageKey(session.languageCode), reportStatus))
      if (session.discarded) return
      session.liveText = ''
      session.committedText = joinText(session.committedText, spokenText)
      if (session.committedText) onText(session.committedText)
      finish('stopped')
    } catch {
      finish('model-failed')
    }
  }

  // Start recording. The recording does nothing else until it is promoted to be
  // the session's engine, so it can also run as a silent backup.
  function createRecording() {
    const recording = {
      stream: null, recorder: null, chunks: [], timeLimit: 0, previewTimer: 0,
      isPreviewBusy: false, previewedSamples: 0, previewText: '', cancelled: false, promoted: false, failedCode: '', started: null
    }
    recording.started = (async () => {
      try {
        recording.stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      } catch (error) {
        recording.failedCode = 'start-failed'
        if (['NotAllowedError', 'SecurityError'].includes(error?.name)) recording.failedCode = 'not-allowed'
        if (error?.name === 'NotFoundError') recording.failedCode = 'audio-capture'
        return false
      }
      if (recording.cancelled) {
        recording.stream.getTracks().forEach((track) => track.stop())
        return false
      }
      try {
        recording.recorder = new MediaRecorder(recording.stream)
      } catch {
        recording.stream.getTracks().forEach((track) => track.stop())
        recording.failedCode = 'start-failed'
        return false
      }
      recording.recorder.ondataavailable = (event) => {
        if (event.data.size > 0) recording.chunks.push(event.data)
      }
      recording.recorder.onstop = () => {
        window.clearTimeout(recording.timeLimit)
        window.clearInterval(recording.previewTimer)
        recording.stream.getTracks().forEach((track) => track.stop())
        if (!recording.cancelled && recording.promoted && !session.discarded) transcribeRecording(recording)
      }
      recording.recorder.start(1000)
      recording.timeLimit = window.setTimeout(() => {
        if (recording.recorder.state !== 'inactive') recording.recorder.stop()
      }, MAX_RECORDING_MS)
      return true
    })()
    return recording
  }

  // Live preview: each time the person pauses, transcribe the phrase they just
  // finished with the small model and add it to the text on screen. The whole
  // recording is transcribed again, more accurately, when the person stops.
  async function previewRecording(recording) {
    if (recording.isPreviewBusy || session.discarded || !session.keepGoing || recording.chunks.length === 0) return
    recording.isPreviewBusy = true
    try {
      const samples = await decodeRecording(new Blob(recording.chunks, { type: recording.recorder.mimeType }))
      const phrase = findPhrase(samples.subarray(recording.previewedSamples))
      if (phrase) {
        const segment = samples.slice(recording.previewedSamples, recording.previewedSamples + phrase.length)
        recording.previewedSamples += phrase.length
        const speechOnly = phrase.hasSpeech ? removeSilence(segment) : segment.subarray(0, 0)
        if (speechOnly.length > 0) {
          const languageKey = getLanguageKey(session.languageCode)
          const previewText = cleanLocalText(await transcribeLocally(speechOnly, languageKey, () => {}, getPreviewModel(languageKey)))
          if (previewText && !session.discarded && session.keepGoing) {
            recording.previewText = joinText(recording.previewText, previewText)
            session.liveText = recording.previewText
            onText(joinText(session.committedText, session.liveText))
          }
        }
      }
    } catch {
      // A preview that fails is skipped; the final transcription still runs.
    } finally {
      recording.isPreviewBusy = false
    }
  }

  // Make a recording the session's engine.
  async function useRecording(recording) {
    session.engine = 'local'
    session.backup = null
    session.stopEngine = () => {
      if (recording.recorder && recording.recorder.state !== 'inactive') recording.recorder.stop()
    }
    session.abortEngine = () => cancelRecording(recording)
    onStatus('local', 'listening', modelPercent)
    // Download the speech model while the person is still speaking.
    const languageKey = getLanguageKey(session.languageCode)
    getWorker().postMessage({ type: 'load', model: getPreviewModel(languageKey) })

    const hasStarted = await recording.started
    if (session.discarded) {
      cancelRecording(recording)
      return
    }
    if (!hasStarted) {
      finish(recording.failedCode || 'start-failed')
      return
    }
    recording.promoted = true
    if (recording.recorder.state === 'inactive') {
      transcribeRecording(recording)
      return
    }
    if (!session.keepGoing) {
      recording.recorder.stop()
      return
    }
    recording.previewTimer = window.setInterval(() => previewRecording(recording), PREVIEW_INTERVAL_MS)
  }

  // --- Browser engine: the browser's own speech service, which shows words live ---

  function beginBrowser() {
    const recognition = new BrowserRecognition()
    let heardSomething = false
    let fatalError = ''
    session.engine = 'browser'
    session.stopEngine = () => recognition.stop()
    session.abortEngine = () => recognition.abort()

    recognition.lang = session.languageCode
    recognition.continuous = true
    recognition.interimResults = true
    recognition.onresult = (event) => {
      if (session.discarded) return
      heardSomething = true
      session.hasBrowserText = true
      // The browser service works, so the backup recording is no longer needed.
      if (session.backup) {
        cancelRecording(session.backup)
        session.backup = null
      }
      session.liveText = readTranscript(event.results)
      onText(joinText(session.committedText, session.liveText))
    }
    recognition.onerror = (event) => {
      // Silence and interruptions are handled when the browser session ends.
      if (event.error === 'no-speech' || event.error === 'aborted') return
      fatalError = event.error
    }
    recognition.onend = () => {
      if (session.discarded) return
      session.committedText = joinText(session.committedText, session.liveText)
      session.liveText = ''
      const canFallBack = !fatalError || FALLBACK_ERRORS.includes(fatalError)

      // The browser service failed, or returned nothing at all. Some browsers
      // "listen" without ever producing text, so the recording takes over.
      if (canFallBack && !session.hasBrowserText && (fatalError || !heardSomething)) {
        if (session.backup) {
          if (fatalError) preferLocal = true
          useRecording(session.backup)
          return
        }
        if (session.keepGoing && isLocalSupported()) {
          if (fatalError) preferLocal = true
          useRecording(createRecording())
          return
        }
      }
      if (fatalError) {
        if (session.keepGoing && FALLBACK_ERRORS.includes(fatalError) && isLocalSupported()) {
          preferLocal = true
          useRecording(createRecording())
          return
        }
        finish(fatalError)
        return
      }
      session.silentRounds = heardSomething ? 0 : session.silentRounds + 1

      const silentLimit = session.hasBrowserText ? MAX_SILENT_ROUNDS_AFTER_SPEECH : MAX_SILENT_ROUNDS
      if (session.keepGoing && session.silentRounds < silentLimit) {
        try {
          beginBrowser()
        } catch {
          finish('start-failed')
        }
        return
      }
      const heardNothing = session.keepGoing && !session.committedText
      finish(heardNothing ? 'no-speech' : 'stopped')
    }
    recognition.start()
    onStatus('browser', 'listening', 0)
  }

  activeSession = session
  if (!BrowserRecognition || preferLocal || options.forceLocal) {
    useRecording(createRecording())
    return
  }
  try {
    beginBrowser()
    // Record alongside the browser service so nothing is lost if it stays silent.
    // Android cannot share the microphone between the two, so it has no backup.
    const isAndroid = /android/i.test(navigator.userAgent)
    if (isLocalSupported() && !isAndroid) {
      session.backup = createRecording()
    }
  } catch (error) {
    if (isLocalSupported()) {
      preferLocal = true
      useRecording(createRecording())
    } else {
      finish(error?.name === 'NotAllowedError' ? 'not-allowed' : 'start-failed')
    }
  }
}

// Stop gracefully and wait for the last words. Resolves with the session text
// and the end code, or with null when nothing was listening.
export function finishListening() {
  if (!activeSession) return Promise.resolve(null)
  const session = activeSession
  session.keepGoing = false
  const done = new Promise((resolve) => session.waiters.push(resolve))
  try {
    session.stopEngine()
  } catch {
    stopListening()
  }
  return done
}

// Change the language of a recording in progress. Returns false when the
// current engine needs a restart to change language.
export function changeListeningLanguage(languageCode) {
  if (!activeSession || activeSession.engine !== 'local') return false
  activeSession.languageCode = languageCode
  return true
}

// Stop at once and ignore anything reported afterwards.
// No audio is kept once the session ends.
export function stopListening() {
  if (!activeSession) return
  const session = activeSession
  activeSession = null
  session.discarded = true
  session.keepGoing = false
  try {
    session.abortEngine()
    session.cancelBackup()
  } catch {
    // The engine had already stopped.
  }
  session.waiters.forEach((resolve) => resolve({ text: '', code: 'cancelled' }))
}
