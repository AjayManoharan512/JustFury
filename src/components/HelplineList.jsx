import helplines from '../data/helplines.json'
import styles from './HelplineList.module.scss'

// Show only the phone numbers returned for this case.
export default function HelplineList({ ids, labels, language }) {
  const matchingHelplines = ids
    .map((id) => helplines.find((helpline) => helpline.id === id))
    .filter(Boolean)

  return (
    <section className={styles.card} aria-labelledby="who-to-call-title">
      <h2 id="who-to-call-title">{labels.result.whoToCall}</h2>
      {matchingHelplines.length === 0 ? (
        <p className={styles.empty}>{labels.result.noHelplines}</p>
      ) : (
        <div className={styles.list}>
          {matchingHelplines.map((helpline) => {
            let label = helpline.label_en
            let reason = helpline.when_en
            if (language === 'ta') {
              label = helpline.label_ta
              reason = `TODO-TA ${reason}`
            }
            return (
              <article className={styles.row} key={helpline.id}>
                <strong className={styles.number}>{helpline.number}</strong>
                <div className={styles.details}>
                  <h3>{label}</h3>
                  <p>{reason}</p>
                </div>
                <a className={styles.call} href={`tel:${helpline.number}`} aria-label={`${labels.result.call} ${helpline.number}`}>
                  {labels.result.call}
                </a>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
