import { useState } from 'react'
import { correctTranscript } from '../api.js'
import styles from './GrammarSuggestion.module.scss'

// This offers a corrected version of spoken text. The person chooses whether to
// use it, because a wrong "correction" to a name, date or amount matters.
export default function GrammarSuggestion({ labels, text, language, onAccept }) {
  const [isChecking, setIsChecking] = useState(false)
  const [suggestion, setSuggestion] = useState(null)
  const copy = labels.grammar

  async function handleCheckClick() {
    setIsChecking(true)
    setSuggestion(await correctTranscript(text, language))
    setIsChecking(false)
  }

  function handleUseClick() {
    onAccept(suggestion.text)
    setSuggestion(null)
  }

  const hasChange = suggestion && suggestion.text.trim() !== text.trim()

  return (
    <div className={styles.wrapper}>
      <button className={styles.check} type="button" disabled={isChecking || !text.trim()} onClick={handleCheckClick}>
        {isChecking ? copy.checking : copy.button}
      </button>
      {suggestion && !hasChange && <p className={styles.note} role="status">{copy.noChange}</p>}
      {hasChange && (
        <section className={styles.card} aria-label={copy.suggestionTitle}>
          <h2>{copy.suggestionTitle}</h2>
          <p className={styles.suggested}>{suggestion.text}</p>
          <p className={styles.note}>{suggestion.source === 'ai' ? copy.aiNote : copy.basicNote}</p>
          <div className={styles.actions}>
            <button className={styles.use} type="button" onClick={handleUseClick}>{copy.use}</button>
            <button className={styles.keep} type="button" onClick={() => setSuggestion(null)}>{copy.keep}</button>
          </div>
        </section>
      )}
    </div>
  )
}
