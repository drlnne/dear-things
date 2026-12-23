import { useRef, useState } from 'react'
import { createBackup, readBackup, unlockBackup } from './backupFile.js'
import { getToday } from './calculations.js'
import { formatDate, t, tCount } from './i18n/index.js'
import Field from './Field.jsx'
import Question from './Question.jsx'
import './Backup.css'

const SHORTEST_PASSWORD = 8

// Gives the browser a file to download
function download(text, fileName) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  // The browser needs the file for a moment, so it's cleaned up a little later
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}

// Asks for a password before saving, or saves without one
function SaveQuestion({ onSave, onCancel }) {
  const [password, setPassword] = useState('')
  const [again, setAgain] = useState('')
  const [triedToSave, setTriedToSave] = useState(false)
  const [busy, setBusy] = useState(false)

  const errors = {}
  if (password.length < SHORTEST_PASSWORD) errors.password = 'backup.error.short'
  else if (password !== again) errors.again = 'backup.error.different'

  async function save(chosenPassword) {
    setBusy(true)
    await onSave(chosenPassword)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setTriedToSave(true)
    if (Object.keys(errors).length === 0) save(password)
  }

  return (
    <Question title={t('backup.protect.title')} text={t('backup.protect.text')} onClose={onCancel}>
      <form className="question-form" onSubmit={handleSubmit} noValidate>
        <Field
          id="password"
          type="password"
          autoComplete="new-password"
          label={t('backup.password')}
          error={triedToSave && errors.password}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <Field
          id="passwordAgain"
          type="password"
          autoComplete="new-password"
          label={t('backup.passwordAgain')}
          error={triedToSave && errors.again}
          value={again}
          onChange={(event) => setAgain(event.target.value)}
        />
        <button type="submit" className="main-button" disabled={busy}>
          {t('backup.protect.with')}
        </button>
        <button type="button" className="quiet-button" disabled={busy} onClick={() => save()}>
          {t('backup.protect.without')}
        </button>
        <button type="button" className="text-button" onClick={onCancel}>
          {t('form.cancel')}
        </button>
      </form>
    </Question>
  )
}

// Asks for the password of a locked backup
function UnlockQuestion({ file, onUnlock, onCancel }) {
  const [password, setPassword] = useState('')
  const [wrong, setWrong] = useState(false)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    const backup = await unlockBackup(file, password)
    setBusy(false)
    if (backup) onUnlock(backup)
    else setWrong(true)
  }

  return (
    <Question title={t('backup.unlock.title')} text={t('backup.unlock.text')} onClose={onCancel}>
      <form className="question-form" onSubmit={handleSubmit} noValidate>
        <Field
          id="password"
          type="password"
          autoComplete="current-password"
          label={t('backup.password')}
          error={wrong && 'backup.error.wrong'}
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            setWrong(false)
          }}
        />
        <button type="submit" className="main-button" disabled={busy}>
          {t('backup.unlock.open')}
        </button>
        <button type="button" className="text-button" onClick={onCancel}>
          {t('form.cancel')}
        </button>
      </form>
    </Question>
  )
}

// The last question before the current items are replaced
function RestoreQuestion({ backup, itemCount, onRestore, onCancel }) {
  const values = {
    date: formatDate(backup.savedOn),
    backup: tCount('backup.things', backup.items.length),
    current: tCount('backup.things', itemCount),
  }
  return (
    <Question
      title={t('backup.restore.title')}
      text={t(itemCount === 0 ? 'backup.restore.text' : 'backup.restore.replace', values)}
      onClose={onCancel}
    >
      <div className="question-buttons">
        <button type="button" className="quiet-button" onClick={onCancel}>
          {t('form.cancel')}
        </button>
        <button type="button" className="main-button" onClick={onRestore}>
          {t('backup.restore.confirm')}
        </button>
      </div>
    </Question>
  )
}

// The Backup part of Settings
export default function Backup({ items, onRestore }) {
  const fileInput = useRef(null)
  // Which question is open: 'save', 'unlock', 'restore' or null
  const [question, setQuestion] = useState(null)
  const [lockedFile, setLockedFile] = useState(null)
  const [backup, setBackup] = useState(null)
  // The result of the last action: 'saved', 'restored', 'invalid' or null
  const [result, setResult] = useState(null)

  function ask(newQuestion) {
    setResult(null)
    setQuestion(newQuestion)
  }

  async function save(password) {
    download(await createBackup(items, password), `dear-things-${getToday()}.json`)
    setQuestion(null)
    setResult('saved')
  }

  async function openFile(event) {
    const file = event.target.files[0]
    if (!file) return
    const content = readBackup(await file.text().catch(() => ''))
    // Emptied, so the same file can be picked again
    fileInput.current.value = ''

    if (content === null) {
      setResult('invalid')
    } else if (content.locked) {
      setLockedFile(content)
      ask('unlock')
    } else {
      askToRestore(content)
    }
  }

  function askToRestore(newBackup) {
    setBackup(newBackup)
    ask('restore')
  }

  function restore() {
    onRestore(backup.items)
    setQuestion(null)
    setResult('restored')
  }

  const close = () => setQuestion(null)

  return (
    <section className="backup">
      <h2>{t('backup.title')}</h2>
      <p>{t('backup.text')}</p>

      {items.length > 0 && (
        <button type="button" className="main-button" onClick={() => ask('save')}>
          {t('backup.save')}
        </button>
      )}
      <button type="button" className="quiet-button" onClick={() => fileInput.current.click()}>
        {t('backup.restore')}
      </button>
      <input
        ref={fileInput}
        type="file"
        accept=".json,application/json"
        hidden
        onChange={openFile}
      />

      {/* Always on the page, so screen readers read the result out when it appears */}
      <p className="backup-result" role="status">
        {result && t(`backup.result.${result}`)}
      </p>

      {question === 'save' && <SaveQuestion onSave={save} onCancel={close} />}
      {question === 'unlock' && (
        <UnlockQuestion file={lockedFile} onUnlock={askToRestore} onCancel={close} />
      )}
      {question === 'restore' && (
        <RestoreQuestion
          backup={backup}
          itemCount={items.length}
          onRestore={restore}
          onCancel={close}
        />
      )}
    </section>
  )
}
