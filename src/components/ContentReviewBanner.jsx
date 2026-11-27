import styles from './ContentReviewBanner.module.scss'

// This banner stays visible until legal content review is confirmed.
export default function ContentReviewBanner({ label }) {
  const shouldShowBanner = import.meta.env.VITE_CONTENT_REVIEWED !== 'true'
  if (!shouldShowBanner) return null

  return <p className={styles.banner} role="status">{label}</p>
}
