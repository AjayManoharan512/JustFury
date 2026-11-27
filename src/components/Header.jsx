import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import styles from './Header.module.scss'

// This header keeps the logo, the 112 call button and the language choice visible on every screen.
export default function Header({ language, onChangeLanguage, labels }) {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.home} aria-label={labels.common.home}>
        <Logo />
      </Link>
      <div className={styles.controls}>
        <a className={styles.emergency} href="tel:112" aria-label={labels.common.emergencyBar} title={labels.common.emergencyBar}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6.6 3h3l1.5 4.2-2 1.4a12 12 0 0 0 6.3 6.3l1.4-2 4.2 1.5v3c0 1-.8 1.8-1.8 1.8C11.4 19.2 4.8 12.6 4.8 4.8 4.8 3.8 5.6 3 6.6 3Z" />
          </svg>
          112
        </a>
      <div className={styles.languageSwitch} role="group" aria-label={labels.language.label}>
        <button
          type="button"
          aria-pressed={language === 'en'}
          onClick={() => onChangeLanguage('en')}
        >
          {labels.language.english}
        </button>
        <button
          type="button"
          aria-pressed={language === 'ta'}
          onClick={() => onChangeLanguage('ta')}
        >
          {labels.language.tamil}
        </button>
      </div>
      </div>
    </header>
  )
}
