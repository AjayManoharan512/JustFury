import { Link } from 'react-router-dom'
import styles from './Info.module.scss'

// This fallback helps people find local support for other legal topics.
export default function Info({ labels, message, onBack }) {
  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>{labels.info.eyebrow}</p>
      <div className={styles.icon} aria-hidden="true">i</div>
      <h1>{labels.info.title}</h1>
      <p className={styles.message}>{message}</p>
      <aside>
        <strong>{labels.info.recommendationTitle}</strong>
        <p>{labels.info.recommendation}</p>
        <p>{labels.info.legalAid} <a href="tel:15100">15100</a></p>
      </aside>
      <p className={styles.disclaimer}>
        {labels.common.disclaimer}
        {labels.common.disclaimerEnglish !== labels.common.disclaimer && (
          <span lang="en">{labels.common.disclaimerEnglish}</span>
        )}
      </p>
      <Link to="/" onClick={onBack}>{labels.info.back} →</Link>
    </section>
  )
}
