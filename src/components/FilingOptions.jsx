import styles from './FilingOptions.module.scss'
import { Link } from 'react-router-dom'

// Match the filing guidance to the document type returned for the case.
export default function FilingOptions({ labels, caseKind, isPoliceComplaint }) {
  if (!isPoliceComplaint) {
    let title = labels.result.otherFilingTitle
    let details = labels.result.otherFilingBody
    if (caseKind === 'civil') {
      title = labels.result.civilOptionsTitle
      details = labels.result.civilOptionsBody
    }
    return (
      <section className={styles.card}>
        <h2>{title}</h2>
        <p>{details}</p>
      </section>
    )
  }

  return (
    <section className={styles.card}>
      <h2>{labels.result.fileComplaint}</h2>
      <div className={styles.filingOption}>
        <h3>{labels.result.onlineTitle}</h3>
        <Link className={styles.guideLink} to="/online-guide">
          {labels.result.guideButton}
        </Link>
      </div>
      <div className={styles.filingOption}>
        <h3>{labels.result.inPersonTitle}</h3>
        <Link className={styles.guideLink} to="/in-person-guide">
          {labels.guides.openInPerson}
        </Link>
      </div>
    </section>
  )
}
