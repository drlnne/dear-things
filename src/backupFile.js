import { SUGGESTED_COST, getToday } from './calculations.js'
import { FEELINGS, SOURCES, isAnswer } from './checkIn.js'
import { MOST_TIMES, PERIOD_DAYS } from './rhythm.js'
import { SEASONS } from './seasons.js'

// The backup file: making it, locking it with a password, and checking it.
// Nothing in here changes the saved items.

const APP = 'dear-things'
// If the file ever changes shape, this number goes up, so old and new files can be told apart
const VERSION = 1

// --- Locking ---

// Turns a password into a key. The 600,000 rounds make guessing passwords very slow.
// The salt is random, so the same password gives a different key in every file.
async function getKey(password, salt) {
  // normalize() makes "é" the same on every keyboard
  const typed = new TextEncoder().encode(password.normalize('NFKC'))
  const material = await crypto.subtle.importKey('raw', typed, 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000 },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}

// A JSON file only holds text, so the locked bytes are written as letters and numbers
function bytesToText(bytes) {
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''))
}

function textToBytes(text) {
  return Uint8Array.from(atob(text), (letter) => letter.charCodeAt(0))
}

async function lock(content, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const key = await getKey(password, salt)
  const locked = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(JSON.stringify(content)),
  )
  return {
    salt: bytesToText(salt),
    iv: bytesToText(iv),
    locked: bytesToText(new Uint8Array(locked)),
  }
}

// --- Checking ---

// A real date written like "2026-12-23". "2026-02-31" is refused.
function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(value)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

function isAmount(value) {
  return Number.isFinite(value) && value > 0
}

function isCount(value, smallest) {
  return Number.isSafeInteger(value) && value >= smallest
}

// The usual rhythm is optional, and older backups don't have it
function isRhythm(rhythm) {
  if (rhythm === undefined) return true
  return (
    rhythm !== null &&
    typeof rhythm === 'object' &&
    isCount(rhythm.times, 1) &&
    rhythm.times <= MOST_TIMES &&
    Object.keys(PERIOD_DAYS).includes(rhythm.per) &&
    isDate(rhythm.since) &&
    isCount(rhythm.carry, 0) &&
    rhythm.carry < PERIOD_DAYS[rhythm.per]
  )
}

// The rules from the item table in SPEC.md
function isItem(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    item.id !== '' &&
    typeof item.name === 'string' &&
    item.name.trim().length >= 1 &&
    item.name.length <= 60 &&
    Object.keys(SUGGESTED_COST).includes(item.category) &&
    isAmount(item.price) &&
    isDate(item.purchaseDate) &&
    isCount(item.startingUses, 0) &&
    Array.isArray(item.loggedUses) &&
    item.loggedUses.every(isDate) &&
    isAmount(item.targetCost) &&
    isCount(item.targetUses, 1) &&
    isRhythm(item.rhythm) &&
    // Also optional: things for all year have no season
    (item.season === undefined || SEASONS.includes(item.season)) &&
    isAnswer(item.feeling, FEELINGS) &&
    isAnswer(item.source, SOURCES) &&
    (item.status === 'active' || (item.status === 'finished' && isDate(item.finishedDate)))
  )
}

// Gives { savedOn, items }, or null if anything in it is wrong
function checkContent(content) {
  if (!isDate(content?.savedOn) || !Array.isArray(content.items)) return null
  if (!content.items.every(isItem)) return null
  // Two items with the same id would be changed and deleted together
  const ids = new Set(content.items.map((item) => item.id))
  if (ids.size !== content.items.length) return null
  return { savedOn: content.savedOn, items: content.items }
}

// --- Used by the Backup screen ---

// Gives the text of a backup file. Without a password, the file is readable by anyone.
export async function createBackup(items, password) {
  const content = { savedOn: getToday(), items }
  const body = password ? await lock(content, password) : content
  return JSON.stringify({ app: APP, version: VERSION, ...body }, null, 2)
}

// Reads the text of a file. Gives one of these:
// { savedOn, items } when it's a good backup
// { locked, salt, iv } when it needs a password first
// null when it isn't a backup, or is damaged
export function readBackup(text) {
  let file
  try {
    file = JSON.parse(text)
  } catch {
    return null
  }
  if (file?.app !== APP || file.version !== VERSION) return null
  if (file.locked === undefined) return checkContent(file)

  const isText = [file.locked, file.salt, file.iv].every((part) => typeof part === 'string')
  return isText ? { locked: file.locked, salt: file.salt, iv: file.iv } : null
}

// Gives { savedOn, items }, or null when the password is wrong or the file is damaged.
// The encryption can't tell those two apart: either way, the lock doesn't open.
export async function unlockBackup(file, password) {
  try {
    const key = await getKey(password, textToBytes(file.salt))
    const content = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: textToBytes(file.iv) },
      key,
      textToBytes(file.locked),
    )
    return checkContent(JSON.parse(new TextDecoder().decode(content)))
  } catch {
    return null
  }
}
