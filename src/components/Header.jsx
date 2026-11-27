import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import styles from './Header.module.scss'

// This header keeps the logo and language choice visible on every screen.
export default function Header({ language, onChangeLanguage, labels }) {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.home} aria-label={labels.common.home}>
        <Logo />
      </Link>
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
    </header>
  )
}
