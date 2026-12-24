// The answers of the little check-in (US11). Both questions are optional.

export const FEELINGS = ['calm', 'happy', 'excited', 'stressed', 'bored', 'low']
export const SOURCES = ['friend', 'social', 'ad', 'shop', 'looking']

// True for one of the answers, and for no answer at all.
// Things added before the check-in existed have no answer either.
export function isAnswer(value, answers) {
  return value === undefined || value === null || answers.includes(value)
}
