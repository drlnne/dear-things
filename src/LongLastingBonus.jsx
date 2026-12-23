import { BONUS_STEPS, getBonusStep } from './calculations.js'
import { t } from './i18n/index.js'
import PointsPill from './PointsPill.jsx'
import './LongLastingBonus.css'

// The five bonus steps as bars. The one this item reached is highlighted.
export default function LongLastingBonus({ item }) {
  const reached = getBonusStep(item)

  return (
    <section className="bonus">
      <header className="bonus-header">
        <h2>{t('bonus.title')}</h2>
        <PointsPill>+{reached.points}</PointsPill>
      </header>
      <ol className="bonus-steps">
        {BONUS_STEPS.map((step) => (
          <li key={step.months} aria-current={step === reached ? 'step' : undefined}>
            <span className="bonus-points">
              {step === reached ? t('bonus.you') : `+${step.points}`}
            </span>
            <span className="bonus-bar" />
            <span className="bonus-time">{t(`bonus.from.${step.months}`)}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
