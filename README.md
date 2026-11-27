# Justfury

Justfury is a mobile-first legal information guide for people in India. It helps someone describe a situation, review possible next steps, organize evidence and prepare a draft. It is a prototype, not a legal service.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`, or preview one with `npm run preview`.

## User flow

```mermaid
flowchart TD
  welcome[Welcome: choose English or Tamil] -->|Type| chat[Describe the situation in chat]
  welcome -->|Speak| consent[Review speech notice]
  consent --> speaking[Speak, then review transcript]
  speaking --> chat
  chat --> api[POST /api/chat]
  api -->|Follow-up question| chat
  api -->|Example match| result[Review next steps and safety alert]
  api -->|No example match| info[Lawyer and DLSA recommendation]
  result --> evidence[Tick evidence and add notes]
  result --> draft[Edit complaint or deposit request]
  draft --> export[Copy text or download PDF]
  result --> online[Online police complaint guide]
  result --> station[In-person police station guide]
  info --> welcome
```

1. Choose English or Tamil. Start by typing a description, or choose **Speak**. Speech recognition is provided by the browser; check and edit the transcript before sending it. The app sends nothing until **Continue**.
2. Answer one chat question at a time. In development, the local responder covers 16 common criminal and civil problems (`src/scenarios.js`); when it cannot tell which one applies it asks the person to pick, and anything else goes to the Info page.
3. Review the result, possible next steps, evidence checklist, helplines and any safety alert. You can add evidence notes, prepare the returned draft, or open the police filing guides for a police complaint.
4. Edit the draft and copy it or download it as a PDF. The draft screen asks before downloading when the name or police station / landlord is missing. Use **Back** to return with the current session data.
5. **Quick Exit** clears the in-memory case data and navigates to Google.

## API and sample content

The frontend sends `POST /api/chat` from `src/api.js` with `messages` and `language`. The selected sample topic is used only by the local mock. If the request cannot reach a backend while running in development, `src/mockData.js` returns sample responses. Invalid backend responses show a retryable error. No AI provider is called directly by the frontend. The transcript check offers a grammar suggestion: the frontend sends `POST /api/correct` with `{ text, language }` and expects `{ text }` back; when no backend answers, it falls back to a free rule-based tidy-up in `src/tidyText.js` (spacing, capitals, full stops, repeated words).

Police portal metadata is in `src/data/portals.json`. Portal-specific fields and steps are intentionally marked for verification against the live Tamil Nadu Police portal. Helpline references and source links are in `src/data/helplines.json`. Legal references remain marked for lawyer review until the content is approved.

## Privacy and limits

There is no login or browser storage. Answers, notes, checklist marks, transcript and draft details are held in React memory for the open session; Quick Exit clears them. Browser speech recognition may process audio using the browser's speech service, according to that browser's settings and provider. Justfury does not keep an audio recording. If the browser has no speech service, or blocks it, the app records the microphone and turns it into text on the device with a Whisper model (`src/whisperWorker.js`); the audio stays in the browser, and only the model files are downloaded from Hugging Face on first use. Set `VITE_SPEECH_MODEL_EN` or `VITE_SPEECH_MODEL_TA` to change the models. When a backend is connected, chat answers are sent to that backend; this prototype does not configure or call an AI provider.

The visible disclaimer is: “This is general information, not legal advice.” Verify important details with a lawyer or the District Legal Services Authority. Tamil UI copy (`src/textTamil.js`) and Tamil guidance content (`src/scenarios.js`) need review by a Tamil speaker and a lawyer before release.

## Project layout

- `src/App.jsx` owns session state and passes it through props.
- `src/components/` contains one screen or shared UI component per file, with SCSS modules beside it.
- `src/api.js`, `src/mockData.js`, and `src/data/` contain the API adapter and sample/reference data.
- `src/textEnglish.js` and `src/text.js` contain English and Tamil UI strings.
- `src/styles/` contains shared SCSS tokens and global styles.

Noto Sans fonts and their license files are bundled under `public/fonts/`.
