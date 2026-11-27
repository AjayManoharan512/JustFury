import styles from './EmergencyBar.module.scss'

// This tap-to-call bar stays visible on every screen.
export default function EmergencyBar({ label }) {
  return (
    <div className={styles.wrapper}>
      <a className={styles.link} href="tel:112">{label}</a>
    </div>
  )
}
