import { Link } from 'react-router-dom'
import styles from './InPersonGuide.module.scss'

// This screen helps someone prepare for a police station visit.
export default function InPersonGuide({ labels }) {
  return (
    <section className={styles.page}>
      <Link className={styles.back} to="/result">‹ {labels.guides.back}</Link>
      <h1>{labels.guides.inPersonTitle}</h1>
      <article className={styles.card}>
        <h2>{labels.guides.carryTitle}</h2>
        <ul>{labels.guides.carryItems.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>
      <article className={styles.card}>
        <h2>{labels.guides.askTitle}</h2>
        <ul>{labels.guides.askItems.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>
      <article className={styles.card}>
        <h2>{labels.guides.refusedTitle}</h2>
        <ul>{labels.guides.refusedItems.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>
      <a className={styles.mapLink} href="https://www.google.com/maps/search/?api=1&query=police+station+near+me" target="_blank" rel="noopener noreferrer">
        {labels.guides.findStation}
      </a>
      <p>{labels.guides.noLocation}</p>
    </section>
  )
}
