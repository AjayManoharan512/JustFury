import { Navigate, Route, Routes } from 'react-router-dom'
import Welcome from './Welcome.jsx'
import Chat from './Chat.jsx'
import Result from './Result.jsx'
import Evidence from './Evidence.jsx'
import Draft from './Draft.jsx'
import Info from './Info.jsx'
import Speaking from './Speaking.jsx'
import TranscriptReview from './TranscriptReview.jsx'
import OnlineGuide from './OnlineGuide.jsx'
import InPersonGuide from './InPersonGuide.jsx'
import SpeechToText from './SpeechToText.jsx'

// This route list passes app state to the screen that needs it.
export default function AppRoutes({ pageState, pageActions }) {
  const { labels, language, response } = pageState
  const hasResult = response && ['result', 'safety', 'draft'].includes(response.type)
  const hasEvidence = response?.evidence_checklist?.length > 0
  const hasDraft = response?.draft
  const hasPoliceGuide = hasResult && response.document_type === 'police_complaint'
  const voiceStep = Math.min(pageState.messages.filter((message) => message.role === 'user').length + 1, 4)
  return (
    <Routes>
      <Route path="/" element={(
        <Welcome labels={labels} onChooseTopic={pageActions.onChooseTopic} voiceAvailable={pageState.voiceAvailable} onStartSpeaking={() => { pageActions.onInfoBack(); pageActions.onOpenSpeaking('/') }} />
      )} />
      <Route path="/chat" element={(
        <Chat
          labels={labels}
          topic={pageState.selectedTopic}
          messages={pageState.messages}
          response={response}
          inputValue={pageState.inputValue}
          setInputValue={pageActions.onChangeInput}
          isLoading={pageState.isLoading}
          errorMessage={pageState.errorMessage}
          onSend={pageActions.onSend}
          onRetry={pageActions.onRetry}
          voiceAvailable={pageState.voiceAvailable}
          onStartSpeaking={() => pageActions.onOpenSpeaking('/chat')}
        />
      )} />
      <Route path="/speaking" element={(
        <Speaking
          labels={labels}
          step={voiceStep}
          transcript={pageState.voiceTranscript}
          isListening={pageState.isListening}
          voiceError={pageState.voiceError}
          voiceStatus={pageState.voiceStatus}
          micLevel={pageState.micLevel}
          voiceAvailable={pageState.voiceAvailable}
          showNotice={pageState.showVoiceNotice}
          onBack={pageActions.onSpeakingBack}
          onToggleListening={pageActions.onToggleListening}
          onDone={pageActions.onStopSpeaking}
          onTypeInstead={pageActions.onTypeInstead}
          onAcceptNotice={pageActions.onAcceptVoiceNotice}
        />
      )} />
      <Route path="/check-voice" element={(
        <TranscriptReview
          labels={labels}
          language={language}
          transcript={pageState.voiceTranscript}
          onChange={pageActions.onChangeTranscript}
          voiceAvailable={pageState.voiceAvailable}
          isLoading={pageState.isLoading}
          onSpeakAgain={pageActions.onSpeakAgain}
          onContinue={pageActions.onTranscriptContinue}
          onBack={pageActions.onTranscriptBack}
        />
      )} />
      <Route path="/result" element={hasResult ? (
        <Result
          labels={labels}
          response={response}
          language={language}
        />
      ) : <Navigate to="/" replace />} />
      <Route path="/evidence" element={hasEvidence ? (
        <Evidence
          labels={labels}
          items={response.evidence_checklist}
          checkedItems={pageState.checkedEvidence}
          setCheckedItems={pageActions.onToggleEvidence}
          notes={pageState.evidenceNotes}
          setNotes={pageActions.onChangeEvidenceNotes}
        />
      ) : <Navigate to="/" replace />} />
      <Route path="/draft" element={hasDraft ? (
        <Draft
          labels={labels}
          yourName={pageState.yourName}
          setYourName={pageActions.onChangeName}
          destination={pageState.destination}
          setDestination={pageActions.onChangeDestination}
          copyMessage={pageState.copyMessage}
          setCopyMessage={pageActions.onCopyMessage}
          draftBody={pageState.draftBody}
          setDraftBody={pageActions.onChangeDraftBody}
          draft={response.draft}
          showFiling={hasPoliceGuide}
        />
      ) : <Navigate to="/" replace />} />
      <Route path="/info" element={response?.type === 'info' ? (
        <Info labels={labels} message={response.message} onBack={pageActions.onInfoBack} />
      ) : <Navigate to="/" replace />} />
      <Route path="/online-guide" element={hasPoliceGuide ? (
        <OnlineGuide labels={labels} messages={pageState.messages} subject={response.draft?.title} />
      ) : <Navigate to="/result" replace />} />
      <Route path="/in-person-guide" element={hasPoliceGuide ? (
        <InPersonGuide labels={labels} />
      ) : <Navigate to="/result" replace />} />
      <Route path="/speech-to-text" element={<SpeechToText labels={labels} language={language} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
