import styles from './Speaking.module.scss'

// This screen shows live speech text and keeps typing available as a fallback.
export default function Speaking({
  labels, step, transcript, isListening, voiceError, voiceAvailable, showNotice,
  onBack, onToggleListening, onDone, onTypeInstead, onAcceptNotice
}) {
  let micClass = styles.micCircle
  if (isListening) micClass = `${styles.micCircle} ${styles.micListening}`

  return (
    <div className={styles.wrapper}>
      <section className={styles.page} aria-hidden={showNotice}>
        <button className={styles.back} type="button" onClick={onBack}>
          <span aria-hidden="true">‹</span>{labels.chat.back}
        </button>
        <h1 className={styles.title}>{labels.voice.speakingTitle}</h1>
        <div className={styles.progressLabel}>
          <span>{labels.chat.step} {step} {labels.chat.of}</span>
          <div className={styles.progressTrack} role="progressbar" aria-label={`${labels.chat.step} ${step} ${labels.chat.of}`} aria-valuenow={step * 25} aria-valuemin="0" aria-valuemax="100">
            <span style={{ width: `${step * 25}%` }} />
          </div>
        </div>
        <div className={styles.assistantBubble}><p>{labels.voice.instruction}</p></div>
        {voiceAvailable ? (
          <button className={micClass} type="button" aria-label={labels.voice.micLabel} aria-pressed={isListening} onClick={onToggleListening}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <rect x="9" y="3" width="6" height="12" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8" />
            </svg>
          </button>
        ) : <p className={styles.error}>{labels.voice.unavailable}</p>}
        {voiceAvailable && <p className={styles.micHint}>{labels.voice.micHint}</p>}
        <div className={styles.waveform} aria-hidden="true">
          {[16, 26, 36, 22, 30, 14, 25].map((height, index) => <span key={index} style={{ height }} />)}
        </div>
        <p className={styles.status} aria-live="polite">{isListening ? labels.voice.listening : labels.voice.stopped}</p>
        {voiceError && <p className={styles.error} role="alert">{voiceError}</p>}
        <section className={styles.transcriptCard}>
          <h2>{labels.voice.transcriptTitle}</h2>
          <p aria-live="polite">{transcript || labels.voice.waitingForWords}</p>
        </section>
        <div className={styles.actions}>
          <button className={styles.done} type="button" onClick={onDone}>{labels.voice.doneSpeaking}</button>
          <button className={styles.typeInstead} type="button" onClick={onTypeInstead}>{labels.voice.typeInstead}</button>
        </div>
        <p className={styles.privacy}>{labels.voice.privacy}</p>
      </section>
      {showNotice && renderVoiceNotice(labels, onAcceptNotice)}
    </div>
  )
}

// This notice explains that the browser processes speech before listening starts.
function renderVoiceNotice(labels, onAccept) {
  // Keep keyboard focus here until the person accepts the notice.
  function keepFocusInNotice(event) {
    if (event.key !== 'Tab') return
    event.preventDefault()
    event.currentTarget.querySelector('button')?.focus()
  }

  return (
    <div className={styles.noticeBackdrop} onKeyDown={keepFocusInNotice}>
      <section className={styles.notice} role="dialog" aria-modal="true" aria-labelledby="voice-notice-title">
        <h2 id="voice-notice-title">{labels.voice.noticeTitle}</h2>
        <p>{labels.voice.noticeBody}</p>
        <button type="button" autoFocus onClick={onAccept}>{labels.voice.noticeOk}</button>
      </section>
    </div>
  )
}
