import { getLevel, getTotalUses, getUnit } from './calculations.js'
import { getCostText } from './itemText.js'
import { t } from './i18n/index.js'
import LevelChip from './LevelChip.jsx'
import LevelTag from './LevelTag.jsx'
import LogButton from './LogButton.jsx'
import ProgressBar from './ProgressBar.jsx'
import ProgressText from './ProgressText.jsx'
import './ItemCard.css'

// One item in the list. Tapping the card opens its details, tapping +1 logs a use.
export default function ItemCard({ item, onOpen, onLog }) {
  const used = getTotalUses(item) > 0

  return (
    <li className="card">
      <LevelTag item={item} small />

      <div className="card-text">
        <div className="card-title">
          {/* This button is stretched over the whole card in the CSS */}
          <button type="button" className="card-open" onClick={() => onOpen(item.id)}>
            {item.name}
          </button>
          <LevelChip level={getLevel(item)} />
        </div>
        <p className={used ? 'card-cost' : 'card-cost not-used'}>{getCostText(item)}</p>
        <ProgressBar item={item} />
        <p className="card-progress">
          <ProgressText item={item} />
        </p>
      </div>

      {/* Finished items can't be logged */}
      {item.status === 'active' && (
        <LogButton
          label={t(`log.label.${getUnit(item)}`, { name: item.name })}
          onLog={() => onLog(item.id)}
        >
          {t('log.plusOne')}
        </LogButton>
      )}
    </li>
  )
}
