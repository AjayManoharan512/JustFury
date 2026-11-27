import styles from './Welcome.module.scss'
import VoiceInput from './VoiceInput.jsx'

// This screen offers voice or topic choices as a starting point.
export default function Welcome({ labels, onChooseTopic, voiceAvailable, onStartSpeaking }) {
  const topics = [
    { id: 'stalking', title: labels.topics.stalking, icon: 'shield' },
    { id: 'deposit', title: labels.topics.deposit, icon: 'money' },
    { id: 'product', title: labels.topics.product, icon: 'box' },
    { id: 'other', title: labels.topics.other, icon: 'more' }
  ]

  return (
    <section className={styles.page}>
      <div className={styles.intro}>
        <h1>{labels.welcome.title}</h1>
        <p className={styles.assurance}>{labels.welcome.assurance}</p>
      </div>
      <div className={styles.speakArea}>
        <VoiceInput
          isAvailable={voiceAvailable}
          label={labels.welcome.speakInstead}
          unavailableText={labels.voice.unavailable}
          variant="primary"
          onClick={onStartSpeaking}
        />
      </div>
      <h2>{labels.welcome.topicPrompt}</h2>
      <div className={styles.topics}>
        {topics.map((topic) => (
          <button className={styles.topic} type="button" key={topic.id} onClick={() => onChooseTopic(topic.id)}>
            <span className={styles.iconTile} aria-hidden="true">
              {getTopicIcon(topic.icon)}
            </span>
            <span className={styles.topicText}>{topic.title}</span>
            <svg className={styles.chevron} viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        ))}
      </div>
      <p className={styles.note}>{labels.welcome.disclaimer}</p>
    </section>
  )
}

// These SVG shapes make the topic cards easier to scan.
function getTopicIcon(name) {
  if (name === 'shield') {
    return <svg viewBox="0 0 24 24"><path d="m12 3 7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></svg>
  }
  if (name === 'money') {
    return <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18m-9 2v4m-2-2h4" /></svg>
  }
  if (name === 'box') {
    return <svg viewBox="0 0 24 24"><path d="m3 7 9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7m-9 4v10" /></svg>
  }
  return <svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></svg>
}
