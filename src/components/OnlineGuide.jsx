import { useState } from 'react'
import { Link } from 'react-router-dom'
import portals from '../data/portals.json'
import styles from './OnlineGuide.module.scss'

// This guide gives copy-ready text without claiming a portal submission happened.
export default function OnlineGuide({ labels, messages, subject }) {
  const [copyStatus, setCopyStatus] = useState('')
  const portal = portals[0]
  const answers = messages.filter((message) => message.role === 'user').map((message) => message.content)
  const dateMatch = answers.join(' ').match(/\b(?:\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{4}-\d{2}-\d{2})\b/)
  const fields = [
    { name: labels.guides.subject, value: subject || labels.guides.subjectValue },
    { name: labels.guides.date, value: dateMatch?.[0] || '' },
    { name: labels.guides.description, value: answers.join('\n\n') }
  ]

  async function handleCopyClick(value) {
    try {
      await navigator.clipboard.writeText(value)
      setCopyStatus(labels.guides.copied)
    } catch {
      setCopyStatus(labels.guides.copyError)
    }
  }

  return (
    <section className={styles.page}>
      <Link className={styles.back} to="/result">‹ {labels.guides.back}</Link>
      <h1>{labels.guides.onlineTitle}</h1>
      <p>{labels.guides.onlineIntro}</p>
      <article className={styles.card}>
        <h2>{portal.name}</h2>
        <p>{labels.guides.portalStatus}</p>
        <p>{labels.guides.alsoApp}: {portal.also_app}</p>
        <a href={portal.url} target="_blank" rel="noopener noreferrer">{labels.guides.openPortal}</a>
      </article>
      <p className={styles.notice}>{labels.guides.notConnected}</p>
      <h2>{labels.guides.copyFields}</h2>
      {fields.map((field) => (
        <div className={styles.copyField} key={field.name}>
          <label htmlFor={`copy-${field.name}`}>{field.name}</label>
          <textarea id={`copy-${field.name}`} value={field.value} placeholder={labels.guides.addOnPortal} readOnly rows={field.name === labels.guides.description ? 5 : 2} />
          <button type="button" onClick={() => handleCopyClick(field.value)}>{labels.guides.copy}</button>
        </div>
      ))}
      {copyStatus && <p role="status">{copyStatus}</p>}
      <article className={`${styles.card} ${styles.after}`}>
        <h2>{labels.result.whatNext}</h2>
        <ol>{labels.result.nextSteps.map((step) => <li key={step}>{step}</li>)}</ol>
      </article>
    </section>
  )
}
