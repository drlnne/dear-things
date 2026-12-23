import Icon from './Icon.jsx'
import './PointsPill.css'

// The honey pill with a star: the balance on My things, and the bonus on the reward screen
export default function PointsPill({ children }) {
  return (
    <p className="points-pill">
      <Icon name="star" size={16} />
      <span>{children}</span>
    </p>
  )
}
