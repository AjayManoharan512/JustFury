import { Link } from 'react-router-dom'
import styles from './Evidence.module.scss'

// This checklist and its notes remain in App state for the current session.
export default function Evidence({ labels, items, checkedItems, setCheckedItems, notes, setNotes }) {
  function handleCheckClick(item) {
    if (checkedItems.includes(item)) {
      const remainingItems = checkedItems.filter((savedItem) => savedItem !== item)
      setCheckedItems(remainingItems)
      return
    }

    setCheckedItems([...checkedItems, item])
  }

  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>{labels.evidence.eyebrow}</p>
      <h1>{labels.evidence.title}</h1>
      <p className={styles.intro}>{labels.evidence.intro}</p>
      <p className={styles.count} aria-live="polite">
        {checkedItems.length} / {items.length}
      </p>
      <fieldset className={styles.list}>
        <legend className="sr-only">{labels.evidence.title}</legend>
        {items.map((item) => (
          <label key={item} className={styles.item}>
            <input
              type="checkbox"
              checked={checkedItems.includes(item)}
              onChange={() => handleCheckClick(item)}
            />
            <span aria-hidden="true">✓</span>
            {item}
          </label>
        ))}
      </fieldset>
      <label className={styles.notesLabel} htmlFor="evidence-notes">
        {labels.evidence.notes}
      </label>
      <textarea
        id="evidence-notes"
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder={labels.evidence.placeholder}
        rows={5}
      />
      <Link className={styles.back} to="/result">{labels.evidence.back}</Link>
    </section>
  )
}
