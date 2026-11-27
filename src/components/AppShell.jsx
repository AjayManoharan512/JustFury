import Header from './Header.jsx'
import AppRoutes from './AppRoutes.jsx'
import EmergencyBar from './EmergencyBar.jsx'
import ContentReviewBanner from './ContentReviewBanner.jsx'
import QuickExitButton from './QuickExitButton.jsx'
import styles from './AppShell.module.scss'

// This component places the shared header above every screen.
export default function AppShell({ pageState, pageActions }) {
  const labels = pageState.labels
  return (
    <div className={styles.app}>
      <EmergencyBar label={labels.common.emergencyBar} />
      <ContentReviewBanner label={labels.common.contentReviewBanner} />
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
