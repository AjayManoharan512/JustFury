// A free, in-browser tidy-up for spoken text: spacing, capital letters, full
// stops, repeated words and filler sounds. It follows fixed rules and does not
// understand meaning, so it never rewrites a sentence. Real grammar correction
// comes from the backend when one is connected (see correctTranscript in api.js).

const fillerWords = /(^|[\s,])(?:um+|uh+|er+m?|hmm+|mm+)(?=$|[\s,.!?])[,]?/gi
const contractions = [
  [/\bi'm\b/gi, "I'm"], [/\bi've\b/gi, "I've"], [/\bi'll\b/gi, "I'll"], [/\bi'd\b/gi, "I'd"],
  [/\bim\b/g, "I'm"], [/\bdont\b/gi, "don't"], [/\bcant\b/gi, "can't"], [/\bwont\b/gi, "won't"],
  [/\bdidnt\b/gi, "didn't"], [/\bdoesnt\b/gi, "doesn't"], [/\bisnt\b/gi, "isn't"], [/\bwasnt\b/gi, "wasn't"],
  [/\bhasnt\b/gi, "hasn't"], [/\bhavent\b/gi, "haven't"], [/\bcouldnt\b/gi, "couldn't"], [/\bwouldnt\b/gi, "wouldn't"]
]

const properNames = /\b(january|february|april|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi
// "march" and "may" are also ordinary words, so they are only capitalised after a date word or number.
const ambiguousMonths = /\b(in|on|of|since|from|till|until|by|before|after|last|next|this|\d+(?:st|nd|rd|th)?)\s+(march|may)\b/gi
const titles = /\b(mr|mrs|ms|dr)\.(?=\s|$)/gi

function capitaliseWord(word) {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
}

function hasLatinLetters(value) {
  return /[a-z]/i.test(value)
}

// Remove a word or short phrase said twice in a row, such as "my my" or "he said he said".
function removeRepeats(value) {
  let result = value
  for (let size = 3; size >= 1; size -= 1) {
    const words = `\\S+(?:\\s+\\S+){${size - 1}}`
    const pattern = new RegExp(`(^|\\s)(${words})(?:\\s+\\2)+(?=$|[\\s,.!?])`, 'giu')
    result = result.replace(pattern, '$1$2')
  }
  return result
}

function fixSpacing(value) {
  return value
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/ +([,.!?;:])/g, '$1')
    .replace(/([,;:!?])(?=[^\s\d"')\]])/g, '$1 ')
    // A full stop jammed against the next sentence ("pay.i waited", "pay.He"), but not web addresses or decimals.
    .replace(/(?<=[a-z஀-௿]{2})\.(?=[A-Z]|[a-z]\s)/g, '. ')
    .replace(/([,.!?;:])\1+/g, '$1')
    .trim()
}

function capitaliseSentences(value) {
  // A full stop after an abbreviation such as "e.g." or "Mr." does not end a sentence.
  return value.replace(/(^|(?<!\b(?:e\.g|i\.e|etc|mr|mrs|ms|dr|vs|no))[.!?]\s+|\n)(["'(]?)([a-z])/gi, (match, lead, quote, letter) => (
    letter === letter.toLowerCase() ? lead + quote + letter.toUpperCase() : match
  ))
}

// Tidy one paragraph. English rules apply only to text with Latin letters;
// other scripts get the spacing, repeat and full-stop fixes.
function tidyParagraph(paragraph) {
  let result = fixSpacing(paragraph)
  if (!result) return result
  if (hasLatinLetters(result)) {
    result = result.replace(fillerWords, '$1')
    result = fixSpacing(result)
  }
  result = removeRepeats(result)
  if (hasLatinLetters(result)) {
    result = result.replace(/\bi\b/g, 'I')
    for (const [pattern, replacement] of contractions) result = result.replace(pattern, replacement)
    result = result.replace(properNames, (word) => capitaliseWord(word))
    result = result.replace(ambiguousMonths, (match, lead, month) => `${lead} ${capitaliseWord(month)}`)
    result = result.replace(titles, (match, title) => `${capitaliseWord(title)}.`)
    result = result.replace(/\b(Mr|Mrs|Ms|Dr)\. ([a-z])/g, (match, title, letter) => `${title}. ${letter.toUpperCase()}`)
    result = capitaliseSentences(result)
  }
  result = result.replace(/^[,;:\s]+/, '')
  if (result && !/[.!?…"')\]]$/.test(result)) result += '.'
  return result
}

export function tidyText(text) {
  return text.split('\n').map(tidyParagraph).join('\n').trim()
}
