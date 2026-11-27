import styles from './VoiceInput.module.scss'

// This button starts the speech path and explains when the browser cannot support it.
export default function VoiceInput({
  isAvailable, label, unavailableText, variant, onClick
}) {
  if (!isAvailable) return <p className={styles.unavailable}>{unavailableText}</p>
  let buttonStyle = styles.outline
  if (variant === 'primary') buttonStyle = styles.primary

  return (
    <button className={`${styles.button} ${buttonStyle}`} type="button" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="9" y="3" width="6" height="12" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8" />
      </svg>
      {label}
    </button>
  )
}
