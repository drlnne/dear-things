import Icon from './Icon.jsx'

// The drawing at the top of the celebration: a rosette with confetti around it.
// Colors are set in Celebration.css, by class name.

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
  star: <path d="M0-10Q2-2 10 0 2 2 0 10-2 2-10 0-2-2 0-10Z" />,
  card: <rect x="-6" y="-9" width="12" height="18" rx="4" />,
  heart: <path d="M0 9S-10 3-10-3.5A5 5 0 0 1 0-5.5 5 5 0 0 1 10-3.5C10 3 0 9 0 9Z" />,
  squiggle: (
    <path className="line" d="M-30 0q7.5-7 15 0t15 0 15 0 15 0" />
  ),
}

// x and y are positions in the drawing, which is 390 wide and 200 high
const confetti = [
  { shape: 'star', color: 'moss', x: 44, y: 10, size: 0.8 },
  { shape: 'squiggle', color: 'honey', x: 58, y: 42 },
  { shape: 'dot', color: 'moss', x: 34, y: 95 },
  { shape: 'heart', color: 'pink', x: 72, y: 146 },
  { shape: 'card', color: 'honey', x: 28, y: 168, turn: 35 },
  { shape: 'dot', color: 'lavender', x: 298, y: 8, size: 0.7 },
  { shape: 'star', color: 'white', x: 336, y: 28, size: 1.2 },
  { shape: 'dot', color: 'honey', x: 360, y: 72, size: 0.8 },
  { shape: 'card', color: 'pink', x: 306, y: 108, turn: -25 },
  { shape: 'squiggle', color: 'lavender', x: 360, y: 146, turn: 78, size: 0.8 },
]

export default function Rosette({ icon }) {
  return (
    <svg className="rosette" viewBox="0 0 390 200" aria-hidden="true">
      {confetti.map(({ shape, color, x, y, turn = 0, size = 1 }, index) => (
        <g key={index} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
          {/* Each piece starts a little after the one before it */}
          <g className={`confetti ${color}`} style={{ animationDelay: `${150 + index * 60}ms` }}>
            {shapes[shape]}
          </g>
        </g>
      ))}

      <polygon className="ribbon moss" points="164,130 187,142 177,198 166,184 153,193" />
      <polygon className="ribbon pink" points="209,142 227,128 249,186 234,179 226,195" />
      <g transform="translate(195 80)">
        <polygon className="honey" points={wavyEdge} />
        <circle className="white" r="53" />
        <circle className="stitches" r="49.5" />
        <circle className="middle" r="46" />
        <g transform="translate(-19 -19)">
          <Icon name={icon} size={38} />
        </g>
      </g>
    </svg>
  )
}
