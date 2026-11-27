import styles from './QuickExitButton.module.scss'

// This fixed button clears the current case before leaving the app.
export default function QuickExitButton({ label, onQuickExit }) {
  return <button className={styles.button} type="button" onClick={onQuickExit}>{label}</button>
}
