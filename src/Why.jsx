import { t } from './i18n/index.js'
import Icon from './Icon.jsx'
import Leaf from './Leaf.jsx'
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
  wiedemann: 'https://doi.org/10.1007/s11367-021-01909-x',
  klepp: 'https://doi.org/10.3390/su12156219',
  eea: 'https://www.eea.europa.eu/en/analysis/publications/europes-consumption-in-a-circular-economy-the-benefits-of-longer-lasting-electronics',
  eeb: 'https://eeb.org/wp-content/uploads/2019/09/Coolproducts-report.pdf',
  klein: 'https://doi.org/10.3390/su17031056',
  gatt: 'https://doi.org/10.1016/j.rcradv.2022.200098',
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

// The long life goals behind the small leaf, each with what backs it up
const GOALS = [
  {
    name: 'clothes',
    findings: [
      { text: 'wears', source: 'wiedemann' },
      { text: 'average', source: 'klepp' },
    ],
  },
  {
    name: 'tech',
    findings: [
      { text: 'replaced', source: 'eea' },
      { text: 'keep', source: 'eeb' },
    ],
  },
  { name: 'beauty', findings: [{ text: 'left', source: 'klein' }] },
  { name: 'stationery', findings: [{ text: 'refill', source: 'gatt' }] },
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

// A text, followed by a link to its source when it has one
function Finding({ text, source, label = source }) {
  return (
    <p>
      {t(text)}{' '}
      {source && <SourceLink source={source}>{t(`why.source.${label}`)}</SourceLink>}
    </p>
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
          {findings.map(({ text, ...finding }) => (
            <Finding key={text} text={`why.${name}.${text}`} {...finding} />
          ))}
        </section>
      ))}

      <section className="why-lens">
        <header>
          <span className="why-lens-icon planet">
            <Leaf growth={1} />
          </span>
          <div>
            <h2>{t('why.goals.title')}</h2>
            <p>{t('why.goals.tagline')}</p>
          </div>
        </header>
        <p>{t('why.goals.intro')}</p>
        {GOALS.map(({ name, findings }) => (
          <div key={name} className="why-goal">
            <h3>{t(`why.goals.${name}`)}</h3>
            <p className="why-solid">{t(`why.goals.${name}.solid`)}</p>
            {findings.map(({ text, ...finding }) => (
              <Finding key={text} text={`why.goals.${name}.${text}`} {...finding} />
            ))}
          </div>
        ))}
      </section>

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
