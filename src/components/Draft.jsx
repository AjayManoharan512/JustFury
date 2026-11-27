import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Draft.module.scss'

// This screen lets people edit and export the draft returned by the API.
export default function Draft({ labels, yourName, setYourName, destination, setDestination, copyMessage, setCopyMessage, draftBody, setDraftBody, draft }) {
  const [downloadError, setDownloadError] = useState('')
  const isDeposit = draft?.title?.toLowerCase().includes('deposit')
  const placeToken = isDeposit ? '[Landlord or Property Manager]' : '[Police Station]'
  const missingCount = Number(!yourName.trim()) + Number(!destination.trim())

  // Replace only the two form fields so the rest of the draft stays editable.
  function getFilledBody() {
    return draftBody.split('[Your name]').join(yourName.trim() || labels.draft.namePreview)
      .split(placeToken).join(destination.trim() || (isDeposit ? labels.draft.landlordPreview : labels.draft.stationPreview))
  }

  function renderPreview() {
    const parts = draftBody.split(/(\[your name\]|\[Police Station\]|\[Landlord or Property Manager\])/gi)
    return parts.map((part, index) => {
      const lowerPart = part.toLowerCase()
      if (lowerPart === '[your name]') return yourName.trim() || <mark key={index}>{labels.draft.namePreview}</mark>
      if (part.toLowerCase() === placeToken.toLowerCase()) return destination.trim() || <mark key={index}>{isDeposit ? labels.draft.landlordPreview : labels.draft.stationPreview}</mark>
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
      const { jsPDF } = await import('jspdf')
      const pdf = new jsPDF()
      pdf.setFont('helvetica')
      pdf.setFontSize(11)
      const lines = pdf.splitTextToSize(`${draft.title}\n\n${getFilledBody()}\n\n${labels.common.disclaimer}`, 180)
      for (let start = 0; start < lines.length; start += 42) {
        if (start > 0) pdf.addPage()
        pdf.text(lines.slice(start, start + 42), 15, 22)
        pdf.setFontSize(9)
        pdf.text(`${labels.common.brand} · ${labels.common.tagline}`, 15, 286)
        pdf.setFontSize(11)
      }
      pdf.save('justfury-draft.pdf')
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
          <label htmlFor="destination">{isDeposit ? labels.draft.landlordLabel : labels.draft.stationLabel}</label>
          <input id="destination" value={destination} placeholder={isDeposit ? labels.draft.landlordPlaceholder : labels.draft.stationPlaceholder} onChange={(event) => setDestination(event.target.value)} />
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
    </section>
  )
}
