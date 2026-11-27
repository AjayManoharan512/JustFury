import { useState } from 'react'
import { Link } from 'react-router-dom'
import helplines from '../data/helplines.json'
import FilingOptions from './FilingOptions.jsx'
import HelplineList from './HelplineList.jsx'
import styles from './Result.module.scss'

// This screen turns the case response into clear next steps.
export default function Result({ labels, response, language }) {
  const [isWhyOpen, setIsWhyOpen] = useState(false)
  const shouldVerifyLaws = import.meta.env.VITE_CONTENT_REVIEWED !== 'true'
  const isPoliceComplaint = response.document_type === 'police_complaint'
  const legalAidHelpline = helplines.find((helpline) => helpline.id === '15100')
  let nextSteps = labels.result.nextStepsGeneral
  let prepareLabel = labels.result.prepareComplaint
  if (isPoliceComplaint) nextSteps = labels.result.nextSteps
  if (response.case_kind === 'civil') {
    nextSteps = labels.result.nextStepsCivil
    prepareLabel = labels.result.prepareDocument
  }

  return (
    <section className={styles.page}>
      {response.safety_alert && (
        <div className={styles.safety} role="alert">
          <strong>{labels.safety.title}</strong>
          <p>{labels.safety.detail}</p>
          <a href="tel:112">{labels.safety.call}</a>
        </div>
      )}
      <Link className={styles.back} to="/chat"><span aria-hidden="true">‹</span>{labels.chat.back}</Link>
      <h1>{labels.result.title}</h1>
      <p className={styles.summary}>{labels.result.intro}</p>
      <section className={styles.card}>
        <h2>{labels.result.understood}</h2>
        <p>{response.message}</p>
      </section>
      <HelplineList ids={response.helpline_ids} labels={labels} language={language} />
      <section className={styles.card}>
        <h2>{labels.result.today}</h2>
        <ol className={styles.actionList}>
          {response.do_today.map((action) => <li key={action}>{action}</li>)}
        </ol>
        {response.dont_do.length > 0 && (
          <aside className={styles.dont}>
            <strong>{labels.result.dontTitle}</strong>
            <ul>{response.dont_do.map((item) => <li key={item}>{item}</li>)}</ul>
          </aside>
        )}
        {response.evidence_checklist.length > 0 && (
          <Link className={styles.textLink} to="/evidence">{labels.result.evidenceLink}</Link>
        )}
      </section>
      <FilingOptions labels={labels} caseKind={response.case_kind} isPoliceComplaint={isPoliceComplaint} />
      <section className={styles.whySection}>
        <button className={styles.whyButton} type="button" aria-expanded={isWhyOpen} aria-controls="why-applies-details" onClick={() => setIsWhyOpen(!isWhyOpen)}>
          {labels.result.why}<span aria-hidden="true">{isWhyOpen ? '−' : '+'}</span>
        </button>
        <div id="why-applies-details" className={styles.laws} hidden={!isWhyOpen}>
          {response.laws.length === 0 ? <p>{labels.result.lawsEmpty}</p> : response.laws.map((law) => (
            <article key={law.ref}>
              <h3>{law.ref}</h3>
              {shouldVerifyLaws && <span className={styles.verification}>{labels.result.toBeVerified}</span>}
              <p>{law.plain_explanation}</p>
              <p>{law.why_it_fits}</p>
            </article>
          ))}
        </div>
      </section>
      {response.needs_lawyer && (
        <aside className={styles.lawyer}>
          <strong>{labels.result.lawyerTitle}</strong>
          <p>{response.needs_lawyer_reason || labels.result.lawyer}</p>
          {legalAidHelpline && (
            <p>{labels.result.lawyerAid} <a href={`tel:${legalAidHelpline.number}`}>{legalAidHelpline.number}</a></p>
          )}
        </aside>
      )}
      <section className={styles.card}>
        <h2>{labels.result.whatNext}</h2>
        <ol className={styles.actionList}>{nextSteps.map((step) => <li key={step}>{step}</li>)}</ol>
      </section>
      <Link className={styles.prepare} to="/draft">{prepareLabel}</Link>
      <p className={styles.disclaimer}>{labels.common.disclaimer}</p>
    </section>
  )
}
