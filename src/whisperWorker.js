import { pipeline } from '@huggingface/transformers'

// This worker turns recorded audio into text on the device, so the page stays
// responsive and no audio leaves the browser. Only the model files are downloaded.
// One loaded pipeline per model name: a small fast model for the live preview
// and a larger one for the final text.
const pipelines = new Map()
const fileProgress = new Map()

function reportProgress(event) {
  if (event.status !== 'progress' || !event.total) return
  fileProgress.set(`${event.name}/${event.file}`, { loaded: event.loaded, total: event.total })
  let loaded = 0
  let total = 0
  for (const file of fileProgress.values()) {
    loaded += file.loaded
    total += file.total
  }
  self.postMessage({ type: 'progress', percent: Math.min(99, Math.round((loaded / total) * 100)) })
}

function loadModel(model) {
  if (!pipelines.has(model)) {
    const loading = pipeline('automatic-speech-recognition', model, { progress_callback: reportProgress })
    loading.catch(() => pipelines.delete(model))
    pipelines.set(model, loading)
  }
  return pipelines.get(model)
}

let queue = Promise.resolve()

self.onmessage = (event) => {
  queue = queue.then(() => handleMessage(event.data))
}

async function handleMessage({ type, id, model, audio, language }) {
  try {
    const transcriber = await loadModel(model)
    if (type !== 'transcribe') return
    self.postMessage({ type: 'transcribing', id })
    const output = await transcriber(audio, {
      language, task: 'transcribe', chunk_length_s: 30, stride_length_s: 5
    })
    self.postMessage({ type: 'result', id, text: output.text || '' })
  } catch (error) {
    if (type === 'transcribe') self.postMessage({ type: 'failed', id, message: String(error?.message || error) })
  }
}
