import { LANGUAGES, t } from './i18n/index.js'
import Choices from './Choices.jsx'
import Coco from './Coco.jsx'
import Icon from './Icon.jsx'
import LevelTag from './LevelTag.jsx'
import './Welcome.css'

const LAST_STEP = 3
const LEVELS = ['new', 'familiar', 'dear', 'treasured']

// Three made-up things around Coco, one for each category
const EXAMPLES = [
  { category: 'clothes', startingUses: 6, loggedUses: [], targetUses: 10 },
  { category: 'tech', startingUses: 10, loggedUses: [], targetUses: 10 },
  { category: 'beauty', startingUses: 3, loggedUses: [], targetUses: 10 },
]

// Step 1
function Hello() {
  return (
    <div className="hello">
      <div className="hello-art" aria-hidden="true">
        <Coco pose="hello" />
        {EXAMPLES.map((item) => (
          <LevelTag key={item.category} item={item} />
        ))}
      </div>
      <h1>{t('app.name')}</h1>
      <p className="hello-tagline">{t('welcome.tagline')}</p>
      <p className="hello-text">{t('welcome.text')}</p>
    </div>
  )
}

// One card of step 2. picture is what shows on the left.
function Story({ name, picture, children }) {
  return (
    <li className="story">
      <span className={`story-picture ${name}`} aria-hidden="true">
        {picture}
      </span>
      <div>
        <h2>{t(`welcome.${name}.title`)}</h2>
        <p>{t(`welcome.${name}.text`)}</p>
      </div>
      {children}
    </li>
  )
}

// Step 2
function HowItWorks({ onOpenWhy }) {
  return (
    <>
      <p className="welcome-eyebrow">{t('welcome.how.eyebrow')}</p>
      <h1>{t('welcome.how.title')}</h1>
      <ul className="stories">
        <Story name="log" picture={t('log.plusOne')} />
        <Story name="dear" picture={<Icon name="heart" />}>
          <ol className="levels">
            {LEVELS.map((level) => (
              <li key={level}>
                <span className={`level-chip ${level}`}>{t(`level.${level}`)}</span>
              </li>
            ))}
          </ol>
        </Story>
        <Story name="celebrate" picture={<Icon name="star" />} />
      </ul>
      <button type="button" className="welcome-why" onClick={onOpenWhy}>
        {t('welcome.why')}
        <Icon name="next" size={18} />
      </button>
    </>
  )
}

// Step 3
function MakeItYours({ language, onChangeLanguage }) {
  return (
    <>
      <h1>{t('welcome.yours.title')}</h1>
      <fieldset className="welcome-language">
        <legend>{t('settings.language')}</legend>
        <Choices
          name="language"
          options={LANGUAGES.map((name) => ({
            value: name,
            lang: name,
            label: (
              <>
                <span className="welcome-language-name">{t(`language.${name}`)}</span>
                <span className="welcome-language-price">{t(`language.${name}.price`)}</span>
              </>
            ),
          }))}
          value={language}
          onChange={onChangeLanguage}
        />
      </fieldset>
      <section className="privacy">
        <header>
          <span className="privacy-icon category-tech">
            <Icon name="lock" />
          </span>
          <h2>{t('welcome.privacy.title')}</h2>
        </header>
        <ul>
          {['account', 'sent', 'backup'].map((promise) => (
            <li key={promise}>
              <Icon name="check" size={20} />
              {t(`welcome.privacy.${promise}`)}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

// The three screens shown the first time the app is opened.
// onFinish receives the screen to land on: 'add' or 'items'.
export default function Welcome({
  step,
  language,
  onNext,
  onBack,
  onChangeLanguage,
  onFinish,
  onOpenWhy,
}) {
  return (
    // The key makes each step a new screen, so it fades in
    <main key={step} className="screen welcome">
      {step > 1 && (
        <header className="welcome-header">
          <button type="button" className="header-link" onClick={onBack}>
            <Icon name="back" size={20} />
            {t('welcome.back')}
          </button>
          {step < LAST_STEP && (
            <button
              type="button"
              className="header-link welcome-skip"
              onClick={() => onFinish('items')}
            >
              {t('welcome.skip')}
            </button>
          )}
        </header>
      )}

      {step === 1 && <Hello />}
      {step === 2 && <HowItWorks onOpenWhy={onOpenWhy} />}
      {step === 3 && <MakeItYours language={language} onChangeLanguage={onChangeLanguage} />}

      <footer className="welcome-footer">
        <p className="dots">
          <span className="visually-hidden">
            {t('welcome.step', { step, total: LAST_STEP })}
          </span>
          {[1, 2, 3].map((dot) => (
            <span key={dot} className={dot === step ? 'dot current' : 'dot'} />
          ))}
        </p>
        {step < LAST_STEP ? (
          <button type="button" className="main-button" onClick={onNext}>
            {t(step === 1 ? 'welcome.begin' : 'welcome.next')}
          </button>
        ) : (
          <>
            <button type="button" className="main-button" onClick={() => onFinish('add')}>
              {t('empty.addFirst')}
            </button>
            <button type="button" className="welcome-later" onClick={() => onFinish('items')}>
              {t('welcome.later')}
            </button>
          </>
        )}
      </footer>
    </main>
  )
}
