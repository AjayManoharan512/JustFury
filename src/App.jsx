import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { isVoiceSupported, stopListening } from './voice.js'
import { createCaseActions } from './caseActions.js'
import { createVoiceActions } from './voiceActions.js'
import { text } from './text.js'
import AppShell from './components/AppShell.jsx'

// App owns the case and voice data for the current browser session.
export default function App() {
  const navigate = useNavigate()
  const [language, setLanguage] = useState('en')
  const [selectedTopic, setSelectedTopic] = useState('')
  const [messages, setMessages] = useState([])
  const [response, setResponse] = useState(null)
  const [draftBody, setDraftBody] = useState('')
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [pendingAnswer, setPendingAnswer] = useState('')
  const [yourName, setYourName] = useState('')
  const [destination, setDestination] = useState('')
  const [checkedEvidence, setCheckedEvidence] = useState([])
  const [evidenceNotes, setEvidenceNotes] = useState('')
  const [copyMessage, setCopyMessage] = useState('')
  const [voiceTranscript, setVoiceTranscript] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const [voiceStatus, setVoiceStatus] = useState(null)
  const [micLevel, setMicLevel] = useState(null)
  const [showVoiceNotice, setShowVoiceNotice] = useState(false)
  const [voiceNoticeAccepted, setVoiceNoticeAccepted] = useState(false)
  const [voiceReturnPath, setVoiceReturnPath] = useState('/')
  const voiceActionsRef = useRef(null)
  const labels = text[language]

  useEffect(() => {
    document.title = `${labels.common.brand} — ${labels.common.tagline}`
    document.documentElement.lang = language
  }, [labels, language])

  useEffect(() => () => {
    stopListening()
    voiceActionsRef.current?.onStopMeter()
  }, [])

  const caseActions = createCaseActions({
    state: { language, selectedTopic, messages, pendingAnswer, labels },
    setters: {
      setSelectedTopic, setMessages, setResponse, setDraftBody, setInputValue, setPendingAnswer,
      setLanguage,
      setYourName, setDestination, setCheckedEvidence,
      setEvidenceNotes, setCopyMessage, setErrorMessage, setIsLoading,
      setVoiceTranscript, setIsListening, setVoiceError, setVoiceStatus, setShowVoiceNotice,
      setVoiceNoticeAccepted, setVoiceReturnPath
    },
    navigate, stopListening
  })
  const voiceActions = createVoiceActions({
    state: { language, voiceTranscript, voiceNoticeAccepted, isListening, voiceReturnPath, labels },
    setters: {
      setVoiceTranscript, setIsListening, setVoiceError, setVoiceStatus, setMicLevel, setShowVoiceNotice,
      setVoiceNoticeAccepted, setVoiceReturnPath
    },
    navigate,
    onSend: caseActions.onSend
  })
  voiceActionsRef.current = voiceActions
  // Keep listening in step with the language switch.
  useEffect(() => {
    voiceActions.onLanguageChanged()
  }, [language])

  const pageState = {
    labels, language, selectedTopic, messages, response, draftBody, inputValue, isLoading, errorMessage,
    checkedEvidence, evidenceNotes, yourName, destination, copyMessage,
    voiceAvailable: isVoiceSupported(), voiceTranscript, isListening, voiceError, voiceStatus, micLevel, showVoiceNotice
  }
  const pageActions = {
    ...caseActions, ...voiceActions, onChangeLanguage: setLanguage, onChangeInput: setInputValue,
    onChangeTranscript: setVoiceTranscript,
    onToggleEvidence: setCheckedEvidence,
    onChangeEvidenceNotes: setEvidenceNotes, onChangeName: setYourName,
    onChangeDestination: setDestination, onChangeDraftBody: setDraftBody,
    onCopyMessage: setCopyMessage
  }

  return <AppShell pageState={pageState} pageActions={pageActions} />
}
