import styles from './Logo.module.scss'

// This logo pairs the Justfury name with a small legal-aid mark.
export default function Logo() {
  return (
    <span className={styles.logo}>
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#1F5C52" />
        <g stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M18 8v20M13 28h10M9 12h18M9 12l-3 7M9 12l3 7M27 12l-3 7M27 12l3 7" />
        </g>
        <g fill="#fff">
          <path d="M5 19h8c0 2.2-1.8 4-4 4s-4-1.8-4-4z" />
          <path d="M23 19h8c0 2.2-1.8 4-4 4s-4-1.8-4-4z" />
        </g>
      </svg>
      <span>Justfury</span>
    </span>
  )
}
