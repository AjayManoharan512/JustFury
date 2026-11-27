import VoiceInput from './VoiceInput.jsx'
import GrammarSuggestion from './GrammarSuggestion.jsx'
import styles from './TranscriptReview.module.scss'

// This screen lets the person correct a transcript before sending it.
export default function TranscriptReview({
  labels, language, transcript, onChange, voiceAvailable, isLoading, onSpeakAgain, onContinue, onBack
}) {
  function handleSubmit(event) {
    event.preventDefault()
    if (transcript.trim()) onContinue()
  }

  return (
    <section className={styles.page}>
      <button className={styles.back} type="button" onClick={onBack}>
        <span aria-hidden="true">‹</span>{labels.chat.back}
      </button>
      <h1>{labels.voice.checkTitle}</h1>
      <p className={styles.help}>{labels.voice.checkHelp}</p>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label htmlFor="voice-transcript">{labels.voice.checkTitle}</label>
        <textarea id="voice-transcript" value={transcript} onChange={(event) => onChange(event.target.value)} rows={8} maxLength={5000} />
        <GrammarSuggestion labels={labels} text={transcript} language={language} onAccept={onChange} />
        <VoiceInput
          isAvailable={voiceAvailable}
          label={labels.voice.speakAgain}
          unavailableText={labels.voice.unavailable}
          variant="outline"
          onClick={onSpeakAgain}
        />
        <button className={styles.continue} type="submit" disabled={isLoading || !transcript.trim()}>
          {isLoading ? labels.common.loading : labels.voice.continue}
        </button>
      </form>
      <p className={styles.notSent}>{labels.voice.notSent}</p>
    </section>
  )
}
