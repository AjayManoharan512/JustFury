// Build the draft PDF. The PDF library's built-in font only covers Latin letters
// and cannot shape Tamil, so Tamil pages are drawn by the browser onto a canvas
// and placed in the PDF as images.
const PAGE_WIDTH = 1240
const PAGE_HEIGHT = 1754
const MARGIN = 110
const LINE_HEIGHT = 40
const BODY_FONT = "24px 'Noto Sans Tamil', 'Noto Sans', sans-serif"
const FOOTER_FONT = "18px 'Noto Sans Tamil', 'Noto Sans', sans-serif"

function needsCanvas(value) {
  return /[^\u0000-ɏ -⁯]/.test(value)
}

// Split text into letters the way a reader sees them, so Tamil marks stay attached.
function splitLetters(word) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(word)].map((part) => part.segment)
  }
  return [...word]
}

function wrapParagraph(context, paragraph, maxWidth) {
  const lines = []
  let line = ''
  for (const word of paragraph.split(' ')) {
    const candidate = line ? `${line} ${word}` : word
    if (context.measureText(candidate).width <= maxWidth) {
      line = candidate
      continue
    }
    if (line) lines.push(line)
    line = ''
    // A single word wider than the page is broken between letters.
    for (const letter of splitLetters(word)) {
      if (line && context.measureText(line + letter).width > maxWidth) {
        lines.push(line)
        line = ''
      }
      line += letter
    }
  }
  lines.push(line)
  return lines
}

async function addCanvasPages(pdf, content, footer) {
  await Promise.all([document.fonts.load(BODY_FONT, content), document.fonts.load(FOOTER_FONT, footer)]).catch(() => {})
  const canvas = document.createElement('canvas')
  canvas.width = PAGE_WIDTH
  canvas.height = PAGE_HEIGHT
  const context = canvas.getContext('2d')
  context.font = BODY_FONT
  const lines = content.split('\n').flatMap((paragraph) => wrapParagraph(context, paragraph, PAGE_WIDTH - MARGIN * 2))
  const linesPerPage = Math.floor((PAGE_HEIGHT - MARGIN * 2 - LINE_HEIGHT) / LINE_HEIGHT)

  for (let start = 0; start < lines.length; start += linesPerPage) {
    context.fillStyle = '#ffffff'
    context.fillRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT)
    context.fillStyle = '#000000'
    context.textBaseline = 'top'
    context.font = BODY_FONT
    lines.slice(start, start + linesPerPage).forEach((line, index) => {
      context.fillText(line, MARGIN, MARGIN + index * LINE_HEIGHT)
    })
    context.font = FOOTER_FONT
    context.fillText(footer, MARGIN, PAGE_HEIGHT - MARGIN + 20)
    if (start > 0) pdf.addPage()
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 210, 297, undefined, 'FAST')
  }
}

function addTextPages(pdf, content, footer) {
  pdf.setFont('helvetica')
  pdf.setFontSize(11)
  const lines = pdf.splitTextToSize(content, 180)
  for (let start = 0; start < lines.length; start += 42) {
    if (start > 0) pdf.addPage()
    pdf.text(lines.slice(start, start + 42), 15, 22)
    pdf.setFontSize(9)
    pdf.text(footer, 15, 286)
    pdf.setFontSize(11)
  }
}

export async function downloadDraftPdf(content, footer) {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF()
  if (needsCanvas(content) || needsCanvas(footer)) await addCanvasPages(pdf, content, footer)
  else addTextPages(pdf, content, footer)
  pdf.save('justfury-draft.pdf')
}
