import { PeekingHead, PeekingPaws } from './Coco.jsx'
import Icon from './Icon.jsx'

// The drawing at the top of the celebration: Coco peeking over a rosette,
// with confetti around them. Colors are set in Celebration.css, by class name.

// The wavy edge: a circle whose radius goes gently in and out 16 times
const WAVES = 16
const wavyEdge = Array.from({ length: 192 }, (_, i) => {
  const angle = (i / 192) * 2 * Math.PI
  const radius = 66 + 5 * Math.cos(WAVES * angle)
  return `${(radius * Math.cos(angle)).toFixed(1)},${(radius * Math.sin(angle)).toFixed(1)}`
}).join(' ')

// Every shape is drawn around the point 0,0 and then moved into place
const shapes = {
  dot: <circle r="6" />,
  star: <path d="M-1-9 2-3 9-2.5 4 2.5 5.5 9 0 6-6 9.5-5 2.5-9.5-2-3-3Z" />,
  card: <rect x="-6" y="-9" width="12" height="18" rx="4" />,
  heart: <path d="M0 9S-10 3-10-3.5A5 5 0 0 1 0-5.5 5 5 0 0 1 10-3.5C10 3 0 9 0 9Z" />,
  squiggle: <path className="line" d="M-30 0q7.5-7 15 0t15 0 15 0 15 0" />,
}

// x and y are positions in the drawing, which is 390 wide and 240 high
const confetti = [
  { shape: 'star', color: 'moss', x: 44, y: 12, size: 0.8 },
  { shape: 'squiggle', color: 'honey', x: 58, y: 50 },
  { shape: 'dot', color: 'moss', x: 34, y: 114 },
  { shape: 'heart', color: 'pink', x: 72, y: 170 },
  { shape: 'card', color: 'honey', x: 28, y: 204, turn: 35 },
  { shape: 'dot', color: 'lavender', x: 298, y: 12, size: 0.7 },
  { shape: 'star', color: 'white', x: 336, y: 38, size: 1.2 },
  { shape: 'dot', color: 'honey', x: 360, y: 88, size: 0.8 },
  { shape: 'card', color: 'pink', x: 312, y: 132, turn: -25 },
  { shape: 'squiggle', color: 'lavender', x: 360, y: 176, turn: 78, size: 0.8 },
]

export default function Rosette({ icon }) {
  return (
    <svg className="rosette" viewBox="0 0 390 240" aria-hidden="true">
      {confetti.map(({ shape, color, x, y, turn = 0, size = 1 }, index) => (
        <g key={index} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
          {/* Each piece starts a little after the one before it */}
          <g className={`confetti ${color}`} style={{ animationDelay: `${150 + index * 60}ms` }}>
            {shapes[shape]}
          </g>
        </g>
      ))}

      {/* Later shapes cover earlier ones: ribbons, Coco's head, the rosette, then the paws */}
      <g transform="translate(90 19) scale(1.05)">
        <path className="moss" d="M78 160L60 206L76 198L88 208L100 166Z" />
        <path className="pink" d="M122 160L140 206L124 198L112 208L100 166Z" />
        <PeekingHead />
        <g transform="translate(100 130) scale(.77)">
          <polygon className="honey" points={wavyEdge} />
          <circle className="white" r="53" />
          <circle className="stitches" r="49.5" />
          <circle className="middle" r="46" />
          <g transform="translate(-21 -21)">
            <Icon name={icon} size={42} />
          </g>
        </g>
        <PeekingPaws />
      </g>
    </svg>
  )
}
