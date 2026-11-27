import Header from './Header.jsx'
import AppRoutes from './AppRoutes.jsx'
import QuickExitButton from './QuickExitButton.jsx'
import styles from './AppShell.module.scss'

// This component keeps the shared header, with its 112 call button, above every screen.
export default function AppShell({ pageState, pageActions }) {
  const labels = pageState.labels
  return (
    <div className={styles.app}>
      <Header
        labels={labels}
        language={pageState.language}
        onChangeLanguage={pageActions.onChangeLanguage}
      />
      <main id="main" className={styles.main}>
        <AppRoutes pageState={pageState} pageActions={pageActions} />
      </main>
      <QuickExitButton label={labels.common.quickExit} onQuickExit={pageActions.onQuickExit} />
    </div>
  )
}
