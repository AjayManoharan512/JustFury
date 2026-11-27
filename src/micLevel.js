// A live microphone level meter, so people can see whether their voice is being
// picked up. It opens its own microphone stream and keeps nothing.
const QUIET_LEVEL = 2
const QUIET_AFTER_MS = 4000

export function isLevelMeterSupported() {
  if (typeof window === 'undefined') return false
  // Android cannot share the microphone between the meter and speech recognition.
  if (/android/i.test(navigator.userAgent)) return false
  return Boolean(navigator.mediaDevices?.getUserMedia && (window.AudioContext || window.webkitAudioContext))
}

// onLevel receives a level from 0 to 10 and whether the microphone has stayed
// quiet since the meter started. Returns a function that stops the meter.
export function startLevelMeter(onLevel) {
  if (!isLevelMeterSupported()) return () => {}
  let isStopped = false
  let stream = null
  let audioContext = null
  let timer = 0

  function stop() {
    isStopped = true
    window.clearInterval(timer)
    stream?.getTracks().forEach((track) => track.stop())
    audioContext?.close().catch(() => {})
  }

  navigator.mediaDevices.getUserMedia({ audio: true }).then((micStream) => {
    stream = micStream
    if (isStopped) {
      stop()
      return
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    audioContext = new AudioContextClass()
    const analyser = audioContext.createAnalyser()
    analyser.fftSize = 1024
    audioContext.createMediaStreamSource(stream).connect(analyser)
    const samples = new Float32Array(analyser.fftSize)
    const startedAt = performance.now()
    let hasHeardSound = false
    let lastLevel = -1
    let lastQuiet = false

    timer = window.setInterval(() => {
      analyser.getFloatTimeDomainData(samples)
      let peak = 0
      for (let index = 0; index < samples.length; index += 1) peak = Math.max(peak, Math.abs(samples[index]))
      // Speech peaks vary a lot, so the scale is stretched towards quiet sounds.
      const level = Math.min(10, Math.round(Math.sqrt(peak) * 14))
      if (level > QUIET_LEVEL) hasHeardSound = true
      const isQuiet = !hasHeardSound && performance.now() - startedAt > QUIET_AFTER_MS
      if (level !== lastLevel || isQuiet !== lastQuiet) onLevel(level, isQuiet)
      lastLevel = level
      lastQuiet = isQuiet
    }, 120)
  }).catch(() => {
    // The speech engine reports microphone errors itself.
  })

  return stop
}
