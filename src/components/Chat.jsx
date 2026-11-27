import { Link } from 'react-router-dom'
import VoiceInput from './VoiceInput.jsx'
import styles from './Chat.module.scss'

// This screen collects one answer at a time and keeps earlier answers in memory.
export default function Chat({ labels, messages, response, inputValue, setInputValue, isLoading, errorMessage, onSend, onRetry, voiceAvailable, onStartSpeaking }) {
  const userMessages = messages.filter((message) => message.role === 'user')
  const step = Math.min(userMessages.length + 1, 4)
  const isFirstStep = userMessages.length === 0
  const question = response?.next_question
  const suggestions = [labels.chat.suggestionOne, labels.chat.suggestionTwo, labels.chat.suggestionThree]
  const hasCompletedIntake = response && ['result', 'safety', 'draft'].includes(response.type)
  const showTextInput = !question || question.input === 'text'

  function handleSubmit(event) {
    event.preventDefault()
    if (inputValue.trim()) onSend(inputValue)
  }

  // Put a sample sentence into the answer box so the user can edit it.
  function handleSuggestionClick(suggestion) {
    setInputValue(suggestion)
    document.getElementById('chat-answer')?.focus()
  }

  return (
    <section className={styles.page}>
      <Link className={styles.back} to="/">
        <span aria-hidden="true">‹</span>{labels.chat.back}
      </Link>
      <div className={styles.progressLabel}>
        <span>{labels.chat.step} {step} {labels.chat.of}</span>
        <div className={styles.progressTrack} role="progressbar" aria-label={`${labels.chat.step} ${step} ${labels.chat.of}`} aria-valuenow={step * 25} aria-valuemin="0" aria-valuemax="100">
          <span style={{ width: `${step * 25}%` }} />
        </div>
      </div>
      <div className={styles.assistantBubble} aria-live="polite">
        <p>{isLoading ? labels.common.loading : isFirstStep ? labels.chat.assistantIntro : response?.message}</p>
      </div>
      {hasCompletedIntake ? (
        <Link className={styles.viewResult} to="/result">{labels.chat.viewNextSteps}</Link>
      ) : (
      <form className={styles.form} onSubmit={handleSubmit}>
        {showTextInput ? (
          <>
            <label htmlFor="chat-answer">{isFirstStep ? labels.chat.tellUs : question?.prompt}</label>
            <textarea id="chat-answer" value={inputValue} onChange={(event) => setInputValue(event.target.value)} placeholder={isFirstStep ? labels.chat.placeholder : ''} rows={4} maxLength={3000} />
            {isFirstStep && renderSuggestionList(labels, suggestions, handleSuggestionClick)}
          </>
        ) : (
          <fieldset className={styles.choiceGroup} disabled={isLoading}>
            <legend>{question.prompt}</legend>
            <p>{labels.chat.choiceHint}</p>
            {question.options.map((option) => (
              <button className={styles.choice} type="button" key={option} onClick={() => onSend(option)}>{option}</button>
            ))}
          </fieldset>
        )}
        <VoiceInput
          isAvailable={voiceAvailable}
          label={labels.chat.speakInstead}
          unavailableText={labels.voice.unavailable}
          variant="outline"
          onClick={onStartSpeaking}
        />
        {errorMessage && <div className={styles.error} role="alert"><span>{errorMessage}</span><button type="button" onClick={onRetry}>{labels.common.retry}</button></div>}
        <p className={styles.skip}>{labels.chat.skip}</p>
        {showTextInput && <div className={styles.continueArea}>
          <span className={styles.disabledHint}>{labels.chat.disabledHint}</span>
          <button className={styles.continue} type="submit" disabled={isLoading || !inputValue.trim()}>{labels.chat.continue}</button>
        </div>}
      </form>
      )}
    </section>
  )
}

// This list lets people choose a sample sentence and edit it before sending.
function renderSuggestionList(labels, suggestions, onChoose) {
  return (
    <>
      <p className={styles.suggestionTitle}>{labels.chat.suggestionsTitle}</p>
      <div className={styles.suggestions}>
        {suggestions.map((suggestion) => (
          <button type="button" key={suggestion} onClick={() => onChoose(suggestion)}>
            <span className={styles.searchIcon} aria-hidden="true">⌕</span>
            <span>{suggestion}</span>
            <span className={styles.fillIcon} aria-hidden="true">↖</span>
          </button>
        ))}
      </div>
    </>
  )
}
