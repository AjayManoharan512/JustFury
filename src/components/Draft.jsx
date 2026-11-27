import { useState } from 'react'
import { Link } from 'react-router-dom'
import { downloadDraftPdf } from '../pdf.js'
import FilingOptions from './FilingOptions.jsx'
import styles from './Draft.module.scss'

// This screen lets people edit and export the draft returned by the API.
export default function Draft({ labels, yourName, setYourName, destination, setDestination, copyMessage, setCopyMessage, draftBody, setDraftBody, draft, showFiling }) {
  const [downloadError, setDownloadError] = useState('')
  // The draft names who it is addressed to with one of these placeholders.
  let place = { token: '[Police Station]', label: labels.draft.stationLabel, placeholder: labels.draft.stationPlaceholder, preview: labels.draft.stationPreview }
  if (draft?.body?.includes('[Landlord or Property Manager]')) {
    place = { token: '[Landlord or Property Manager]', label: labels.draft.landlordLabel, placeholder: labels.draft.landlordPlaceholder, preview: labels.draft.landlordPreview }
  } else if (draft?.body?.includes('[Recipient]')) {
    place = { token: '[Recipient]', label: labels.draft.recipientLabel, placeholder: labels.draft.recipientPlaceholder, preview: labels.draft.recipientPreview }
  }
  const placeToken = place.token
  const missingCount = Number(!yourName.trim()) + Number(!destination.trim())

  // Replace only the two form fields so the rest of the draft stays editable.
  function getFilledBody() {
    return draftBody.split('[Your name]').join(yourName.trim() || labels.draft.namePreview)
      .split(placeToken).join(destination.trim() || place.preview)
      .split('[Date]').join(new Date().toLocaleDateString('en-IN'))
  }

  function renderPreview() {
    const parts = draftBody.split(/(\[your name\]|\[Police Station\]|\[Landlord or Property Manager\]|\[Recipient\])/gi)
    return parts.map((part, index) => {
      const lowerPart = part.toLowerCase()
      if (lowerPart === '[your name]') return yourName.trim() || <mark key={index}>{labels.draft.namePreview}</mark>
      if (part.toLowerCase() === placeToken.toLowerCase()) return destination.trim() || <mark key={index}>{place.preview}</mark>
      return part
    })
  }

  async function handleCopyClick() {
    try {
      await navigator.clipboard.writeText(`${draft.title}\n\n${getFilledBody()}\n\n${labels.common.disclaimer}`)
      setCopyMessage(labels.draft.copied)
    } catch {
      setCopyMessage(labels.draft.copyError)
    }
  }

  async function handleDownloadClick() {
    if (missingCount > 0 && !window.confirm(labels.draft.confirmDownload)) return
    try {
      await downloadDraftPdf(
        `${draft.title}

${getFilledBody()}

${labels.common.disclaimer}`,
        `${labels.common.brand} · ${labels.common.tagline}`
      )
      setDownloadError('')
    } catch {
      setDownloadError(labels.draft.downloadError)
    }
  }

  return (
    <section className={styles.page}>
      <Link className={styles.back} to="/result"><span aria-hidden="true">‹</span>{labels.draft.back}</Link>
      <div className={styles.progressLabel}>
        <span>{labels.draft.step} 4 {labels.draft.of}</span>
        <div className={styles.progressTrack} role="progressbar" aria-label={`${labels.draft.step} 4 ${labels.draft.of}`} aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"><span /></div>
      </div>
      <h1>{draft.title}</h1>
      <p className={styles.subtitle}>{labels.draft.subtitle}</p>
      <div className={styles.columns}>
        <div className={styles.fields}>
          <label htmlFor="your-name">{labels.draft.nameLabel}</label>
          <input id="your-name" value={yourName} placeholder={labels.draft.namePlaceholder} onChange={(event) => setYourName(event.target.value)} />
          <label htmlFor="destination">{place.label}</label>
          <input id="destination" value={destination} placeholder={place.placeholder} onChange={(event) => setDestination(event.target.value)} />
          <label htmlFor="draft-body">{labels.draft.bodyLabel}</label>
          <textarea id="draft-body" rows={12} value={draftBody} onChange={(event) => setDraftBody(event.target.value)} />
        </div>
        <div className={styles.previewColumn}>
          <article className={styles.preview}>
            <strong>{labels.draft.preview}</strong>
            <h2>{draft.title}</h2>
            <p>{renderPreview()}</p>
          </article>
          {missingCount > 0 && <p className={styles.missing}>{missingCount} {labels.draft.missing}</p>}
          <div className={styles.actions}>
            <button className={styles.download} type="button" onClick={handleDownloadClick}>{labels.draft.download}</button>
            <button className={styles.copy} type="button" onClick={handleCopyClick}>{labels.draft.copy}</button>
          </div>
          {copyMessage && <p className={styles.status} role="status">{copyMessage}</p>}
          {downloadError && <p className={styles.status} role="alert">{downloadError}</p>}
          <p className={styles.lawyerNote}>{labels.draft.lawyerNote}</p>
        </div>
      </div>
      {showFiling && (
        <div className={styles.filing}>
          <FilingOptions labels={labels} caseKind="criminal" isPoliceComplaint />
        </div>
      )}
    </section>
  )
}
