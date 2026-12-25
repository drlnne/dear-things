import './Leaf.css'

const SHAPE = 'M5.5 18.5C4 10.5 9 5 19 5c0 10-5.5 15-13.5 13.5Z'

// A leaf that grows from its stem, inside the pale shape of the full leaf.
// growth goes from 0 to 1. The square root makes the green area grow with it:
// without it, a leaf that is half grown would only look a quarter full.
export default function Leaf({ growth }) {
  return (
    <svg className="leaf" viewBox="4 4 16 16" aria-hidden="true">
      <path className="leaf-room" d={SHAPE} />
      <g className="leaf-grown" style={{ transform: `scale(${Math.sqrt(growth)})` }}>
        <path d={SHAPE} />
        <path className="leaf-vein" d="M5.5 18.5c2-3.5 4.5-6 8-8" />
      </g>
    </svg>
  )
}
