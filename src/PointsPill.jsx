import Icon from './Icon.jsx'
import './PointsPill.css'

// The honey pill with a star, for any amount of points. With onClick it becomes a button.
export default function PointsPill({ children, onClick }) {
  const content = (
    <>
      <Icon name="star" size={16} />
      <span>{children}</span>
    </>
  )
  if (!onClick) return <p className="points-pill">{content}</p>
  return (
    <button type="button" className="points-pill" onClick={onClick}>
      {content}
    </button>
  )
}
