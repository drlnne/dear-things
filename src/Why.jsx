import { t } from './i18n/index.js'
import Icon from './Icon.jsx'
import './Why.css'

// Where each source can be read. doi.org links are permanent addresses for studies.
const SOURCES = {
  knutson: 'https://doi.org/10.1016/j.neuron.2006.11.010',
  silvera: 'https://doi.org/10.1108/07363760810845381',
  dittmar: 'https://doi.org/10.1037/a0037409',
  maraz: 'https://doi.org/10.1111/add.13223',
  lejoyeux: 'https://doi.org/10.3109/00952990.2010.493590',
  carter: 'https://doi.org/10.1037/a0017145',
  vanboven: 'https://doi.org/10.1037/0022-3514.85.6.1193',
  macarthur: 'https://www.ellenmacarthurfoundation.org/a-new-textiles-economy',
}

// Each finding is the name of its text, and the source it comes from.
// label is only for a source that was just named: it then says "Same report".
const LENSES = [
  {
    name: 'mind',
    findings: [
      { text: 'reward', source: 'knutson' },
      { text: 'impulse', source: 'silvera' },
      { text: 'possessions', source: 'dittmar' },
    ],
  },
  {
    name: 'money',
    findings: [
      { text: 'compulsive', source: 'maraz' },
      { text: 'distress', source: 'lejoyeux' },
      { text: 'cost' },
    ],
  },
  {
    name: 'people',
    findings: [
      { text: 'compare', source: 'carter' },
      { text: 'experiences', source: 'vanboven' },
    ],
  },
  {
    name: 'planet',
    findings: [
      { text: 'worn', source: 'macarthur' },
      { text: 'waste', source: 'macarthur', label: 'same' },
    ],
  },
]

// Opens in a new tab, so the app stays open behind it
function SourceLink({ source, children }) {
  return (
    <a href={SOURCES[source]} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> {t('why.newTab')}</span>
    </a>
  )
}

export default function Why({ backLabel, onBack }) {
  return (
    <main className="screen why">
      <button type="button" className="header-link" onClick={onBack}>
        <Icon name="back" size={20} />
        {backLabel}
      </button>

      <p className="why-eyebrow">{t('why.title')}</p>
      <h1>{t('why.heading')}</h1>
      <p className="why-intro">{t('why.intro')}</p>

      {LENSES.map(({ name, findings }) => (
        <section key={name} className="why-lens">
          <header>
            <span className={`why-lens-icon ${name}`}>
              <Icon name={name} />
            </span>
            <div>
              <h2>{t(`why.${name}.title`)}</h2>
              <p>{t(`why.${name}.tagline`)}</p>
            </div>
          </header>
          {findings.map(({ text, source, label = source }) => (
            <p key={text}>
              {t(`why.${name}.${text}`)}{' '}
              {source && <SourceLink source={source}>{t(`why.source.${label}`)}</SourceLink>}
            </p>
          ))}
        </section>
      ))}

      <p className="why-question">{t('why.question')}</p>

      <section className="why-care">
        <h2>{t('why.care.title')}</h2>
        <p>{t('why.care.text')}</p>
      </section>

      <section className="why-sources">
        <h2>{t('why.sources')}</h2>
        <ul>
          {Object.keys(SOURCES).map((source) => (
            <li key={source}>
              <SourceLink source={source}>
                {/* The titles stay in English, so the studies can be found */}
                <span lang="en">{t(`why.reference.${source}`)}</span>
              </SourceLink>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
