import { Link } from 'react-router-dom'
import styles from './Welcome.module.scss'
import VoiceInput from './VoiceInput.jsx'

// This screen offers voice or topic choices as a starting point.
export default function Welcome({ labels, onChooseTopic, voiceAvailable, onStartSpeaking }) {
  const topics = ['cyber', 'theft_fraud', 'violence', 'women_child', 'money', 'consumer', 'work', 'property_family', 'other']
    .map((id) => ({ id, title: labels.topics[id] }))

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
        <Link className={styles.toolLink} to="/speech-to-text">{labels.welcome.speechTool}</Link>
      </div>
      <h2>{labels.welcome.topicPrompt}</h2>
      <div className={styles.topics}>
        {topics.map((topic) => (
          <button className={styles.topic} type="button" key={topic.id} onClick={() => onChooseTopic(topic.id)}>
            <span className={styles.iconTile} aria-hidden="true">
              {getTopicIcon(topic.id)}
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
const topicIcons = {
  cyber: <><rect x="6" y="3" width="12" height="18" rx="2" /><path d="M10 17h4m-2-10v4m0 2.5v.5" /></>,
  theft_fraud: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4m-4 4v2" /></>,
  violence: <><path d="m12 3 7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z" /><path d="M12 8v5m0 3v.5" /></>,
  women_child: <><circle cx="9" cy="7" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17.5" cy="10" r="2" /><path d="M14.5 20c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5" /></>,
  money: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18m-9 2v4m-2-2h4" /></>,
  consumer: <path d="m3 7 9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7m-9 4v10" />,
  work: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
  property_family: <path d="m3 11 9-7 9 7m-16-1.5V20h14V9.5M10 20v-6h4v6" />,
  other: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>
}

function getTopicIcon(id) {
  return <svg viewBox="0 0 24 24">{topicIcons[id] || topicIcons.other}</svg>
}
