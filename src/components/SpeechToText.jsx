import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSpeechRecognition } from '../useSpeechRecognition.js'
import GrammarSuggestion from './GrammarSuggestion.jsx'
import styles from './SpeechToText.module.scss'

// Languages offered by the browser speech service, shown in their own script.
const speechLanguages = [
  { code: 'en-IN', name: 'English (India)' },
  { code: 'en-US', name: 'English (US)' },
  { code: 'ta-IN', name: 'தமிழ் (Tamil)' },
  { code: 'hi-IN', name: 'हिन्दी (Hindi)' },
  { code: 'te-IN', name: 'తెలుగు (Telugu)' },
  { code: 'ml-IN', name: 'മലയാളം (Malayalam)' },
  { code: 'kn-IN', name: 'ಕನ್ನಡ (Kannada)' }
]

// This screen turns speech into editable text with the browser's own speech service.
export default function SpeechToText({ labels, language }) {
  const speech = useSpeechRecognition()
  const [speechLanguage, setSpeechLanguage] = useState(language === 'ta' ? 'ta-IN' : 'en-IN')
  const [notice, setNotice] = useState('')
  const copy = labels.speechTool
  const isActive = speech.status === 'listening' || speech.status === 'starting'
  const isPaused = speech.status === 'paused'
  const trimmedText = speech.text.trim()
  const wordCount = trimmedText ? trimmedText.split(/\s+/).length : 0
  const errorMessage = speech.errorCode ? (copy.errors[speech.errorCode] || copy.errors.other) : ''

  let statusText = copy.statusIdle
  if (speech.status === 'starting') statusText = copy.statusStarting
  if (speech.status === 'listening') statusText = copy.statusListening
  if (isPaused) statusText = copy.statusPaused
  if (speech.status === 'processing') {
    statusText = copy.statusProcessing
    if (speech.devicePhase?.phase === 'loading') statusText = `${copy.statusPreparing} ${speech.devicePhase.percent}%`
  }
  const isProcessing = speech.status === 'processing'
  const isOnDevice = speech.engine === 'device' && (isActive || isProcessing)

  function handleMicClick() {
    setNotice('')
    if (isActive) speech.stop()
    else speech.start(speechLanguage)
  }

  function handlePauseClick() {
    setNotice('')
    if (isPaused) speech.start(speechLanguage)
    else speech.pause()
  }

  async function handleCopyClick() {
    try {
      await navigator.clipboard.writeText(speech.text)
      setNotice(copy.copied)
    } catch {
      setNotice(copy.copyError)
    }
  }

  function handleDownloadClick() {
    const url = URL.createObjectURL(new Blob([speech.text], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'justfury-transcript.txt'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    setNotice(copy.downloaded)
  }

  function handleClearClick() {
    speech.clear()
    setNotice('')
  }

  return (
    <section className={styles.page}>
      <Link className={styles.back} to="/"><span aria-hidden="true">‹</span>{labels.chat.back}</Link>
      <h1>{copy.title}</h1>
      <p className={styles.intro}>{copy.intro}</p>

      {!speech.isSupported ? (
        <p className={styles.error} role="alert">{copy.errors.unsupported}</p>
      ) : (
        <div className={styles.layout}>
          <div className={styles.controlCard}>
            <label className={styles.fieldLabel} htmlFor="speech-language">{copy.languageLabel}</label>
            <select id="speech-language" className={styles.select} value={speechLanguage} disabled={isActive || isProcessing} onChange={(event) => setSpeechLanguage(event.target.value)}>
              {speechLanguages.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}
            </select>
            <p className={styles.hint}>{copy.languageHint}</p>

            <button
              className={isActive ? `${styles.mic} ${styles.micActive}` : styles.mic}
              type="button"
              aria-pressed={isActive}
              aria-label={isActive ? copy.stop : copy.start}
              disabled={isProcessing}
              onClick={handleMicClick}
            >
              {isActive ? (
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect className={styles.stopShape} x="7" y="7" width="10" height="10" rx="2" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <rect x="9" y="3" width="6" height="12" rx="3" />
                  <path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8" />
                </svg>
              )}
            </button>
            <p className={styles.micLabel}>{isActive ? copy.stop : copy.start}</p>

            <div className={speech.status === 'listening' ? `${styles.waveform} ${styles.waveformActive}` : styles.waveform} aria-hidden="true">
              {[14, 26, 36, 22, 32, 18, 28, 12, 24].map((height, index) => (
                <span key={index} style={speech.micLevel ? { height, animation: 'none', transform: `scaleY(${0.2 + (speech.micLevel.level / 10) * 0.8})` } : { height, animationDelay: `${index * 90}ms` }} />
              ))}
            </div>
            {isActive && speech.micLevel?.isQuiet && <p className={styles.quiet} role="status">{copy.micQuiet}</p>}
            <p className={styles.status} role="status">
              <span className={speech.status === 'listening' ? `${styles.dot} ${styles.dotLive}` : styles.dot} aria-hidden="true" />
              {statusText}
            </p>

            <button className={styles.secondary} type="button" disabled={(!isActive && !isPaused) || isProcessing} onClick={handlePauseClick}>
              {isPaused ? copy.resume : copy.pause}
            </button>
            <p className={styles.permission}>{copy.permissionLabel}: <strong>{copy.permission[speech.permission]}</strong></p>
          </div>

          <div className={styles.textCard}>
            <h2 className={styles.fieldLabel}>{copy.previewLabel}</h2>
            <p className={styles.preview} aria-live="polite">
              {speech.text || speech.interimText
                ? <>{speech.text}{speech.text && speech.interimText ? ' ' : ''}<span>{speech.interimText}</span></>
                : <em>{copy.previewEmpty}</em>}
            </p>
            {isOnDevice && <p className={styles.hint}>{copy.deviceNote}</p>}
            <label className={styles.fieldLabel} htmlFor="speech-text">{copy.textLabel}</label>
            <textarea
              id="speech-text"
              className={styles.textarea}
              value={speech.text}
              placeholder={copy.placeholder}
              rows={10}
              onChange={(event) => speech.setText(event.target.value)}
            />
            <p className={styles.counts}>{wordCount} {copy.words} · {speech.text.length} {copy.characters}</p>
            <GrammarSuggestion labels={labels} text={speech.text} language={speechLanguage.slice(0, 2)} onAccept={speech.setText} />
            <div className={styles.actions}>
              <button type="button" disabled={!trimmedText} onClick={handleCopyClick}>{copy.copy}</button>
              <button type="button" disabled={!trimmedText} onClick={handleDownloadClick}>{copy.download}</button>
              <button type="button" disabled={!speech.text && !speech.interimText} onClick={handleClearClick}>{copy.clear}</button>
            </div>
            {notice && <p className={styles.notice} role="status">{notice}</p>}
            {errorMessage && <p className={styles.error} role="alert">{errorMessage}</p>}
          </div>
        </div>
      )}
      <p className={styles.compatibility}>{copy.compatibility}</p>
    </section>
  )
}
