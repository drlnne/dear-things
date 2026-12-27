import Icon from './Icon.jsx'
import './Coco.css'

// Coco the mascot. The shapes come from the drawings in design/mascot/.
// Coco's colors are part of the drawing, so they stay the same in light and dark mode.

const LOAF = 'M24 150C24 118 58 104 100 104S176 118 176 150C176 176 154 183 100 183S24 176 24 150Z'
const NAP = 'M26 154C26 120 62 92 114 92C158 92 184 120 184 152C184 176 158 183 104 183S26 176 26 154Z'
const HEART = 'M0 20C-24 6-21-14-9-14C-3-14 0-9 0-6C0-9 3-14 9-14C21-14 24 6 0 20Z'

// Ears, face shape, stitches, cheeks and nose: the same in every pose
function Head() {
  return (
    <>
      <path d="M-50-4C-57-32-54-53-47-56C-38-59-20-46-9-37Z" fill="#FFFAFC" />
      <path d="M50-4C57-32 54-53 47-56C38-59 20-46 9-37Z" fill="#FFFAFC" />
      <path d="M-43-24C-46-36-45-43-42-44C-38-45-30-39-24-34Z" fill="#F2B8CB" />
      <path d="M43-24C46-36 45-43 42-44C38-45 30-39 24-34Z" fill="#F2B8CB" />
      <ellipse rx="58" ry="43" fill="#FFFAFC" />
      <path
        d="M18-37Q24-22 43-21"
        fill="none"
        stroke="#8E2C5A"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="4 5"
      />
      <ellipse cx="-42" cy="20" rx="8.5" ry="5" fill="#F5C9D7" />
      <ellipse cx="42" cy="20" rx="8.5" ry="5" fill="#F5C9D7" />
      <path d="M-5 14Q0 12 5 14Q4 19 0 20Q-4 19-5 14Z" fill="#D9668F" />
    </>
  )
}

function SmallSmile() {
  return (
    <path
      d="M-9 22Q-4 28 0 21Q4 28 9 22"
      fill="none"
      stroke="#2B1E27"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  )
}

// An open eye. The inner group is the part that blinks.
function Eye({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="coco-eye">
        <ellipse cy="1" rx="11.5" ry="12.5" fill="#6CA3D6" />
        <ellipse cy="1.5" rx="7.8" ry="9.6" fill="#3A2433" />
        <circle cx="3" cy="-3" r="2.8" fill="#EAF2F8" />
      </g>
    </g>
  )
}

// The head with laughing eyes and an open mouth
function HappyHead() {
  return (
    <>
      <Head />
      <path
        d="M-35 6Q-24-11-13 6M13 6Q24-11 35 6"
        fill="none"
        stroke="#2B1E27"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path d="M-10 22Q0 25 10 22Q9 35 0 35Q-9 35-10 22Z" fill="#8E2C5A" />
      <path d="M-6 31Q0 27 6 31Q3 35 0 35Q-3 35-6 31Z" fill="#F2B8CB" />
    </>
  )
}

function PawPads({ transform }) {
  return (
    <g transform={transform} fill="#F2B8CB">
      <ellipse cy="2" rx="4.5" ry="3.8" />
      <circle cx="-5.5" cy="-4" r="2" />
      <circle cy="-6" r="2" />
      <circle cx="5.5" cy="-4" r="2" />
    </g>
  )
}

function HeartPatch({ transform }) {
  return (
    <path
      transform={transform}
      d={HEART}
      fill="#F2B8CB"
      stroke="#8E2C5A"
      strokeWidth="2.5"
      strokeDasharray="4 4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}

function ClosedEyes() {
  return (
    <path
      d="M-36 2Q-24 14-12 2M12 2Q24 14 36 2"
      fill="none"
      stroke="#2B1E27"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  )
}

function Paw({ transform }) {
  return (
    <g transform={transform} stroke="#CDB6C4" strokeWidth="2.5">
      <ellipse rx="15" ry="11.5" fill="#FFFAFC" />
      <path d="M-4 5V10M4 5V10" strokeLinecap="round" />
    </g>
  )
}

// The round body for sitting and hugging
function LoafBody() {
  return (
    <>
      <clipPath id="coco-loaf">
        <path d={LOAF} />
      </clipPath>
      <path d={LOAF} fill="#FFFAFC" />
      {/* The shadow under the head, cut off at the edge of the body */}
      <ellipse cx="100" cy="90" rx="58" ry="44" fill="#E6D6DF" clipPath="url(#coco-loaf)" />
    </>
  )
}

function Sitting() {
  return (
    <>
      <LoafBody />
      <HeartPatch transform="translate(149 146) rotate(14) scale(.85)" />
      <path
        d="M60 171Q73 157 86 171M98 171Q111 157 124 171M27 138C41 142 49 154 46 170"
        fill="none"
        stroke="#CDB6C4"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g transform="translate(100 84)">
        <Head />
        <Eye x={-24} />
        <Eye x={24} />
        <SmallSmile />
      </g>
    </>
  )
}

// The raised arm. It leaves the shoulder at 0,0, bends softly at the elbow and goes up to the paw.
const ARM = 'M3 16.7C-10.6 13.7-22.8 6.1-28.1-10.6C-30.4-18.2-31.2-24.3-31.2-31.2C-31.2-39.5-25.8-44.8-18.6-44.8S-6.1-39.5-6.1-31.9C-6.1-27.4-7.6-23.6-7.6-19.8C-7.6-11.4 0-7.6 9.1-5.3Z'

const HELLO =
  'M44 162C42 132 66 104 100 104S158 132 156 162C155 180 138 184 100 184S45 180 44 162Z'

function Waving() {
  return (
    <>
      {/* The tail */}
      <path
        d="M140 166C174 170 188 144 172 124"
        fill="none"
        stroke="#FFFAFC"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <clipPath id="coco-hello">
        <path d={HELLO} />
      </clipPath>
      <path d={HELLO} fill="#FFFAFC" />
      <ellipse cx="108" cy="84" rx="58" ry="44" fill="#E6D6DF" clipPath="url(#coco-hello)" />
      {/* The waving arm. The outer group puts it on the shoulder, the inner one swings around it. */}
      <g transform="translate(57 132)">
        <g className="coco-wave">
          <path d={ARM} fill="#FFFAFC" />
          <path
            d="M3-9.9C7.6-7.6 10.6-3 10.6 3.8"
            fill="none"
            stroke="#CDB6C4"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <PawPads transform="translate(-18.6 -30.4) rotate(-4) scale(.95)" />
        </g>
      </g>
      <path
        d="M66 181Q78 167 90 181M100 181Q112 167 124 181"
        fill="none"
        stroke="#CDB6C4"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M20 88Q20 78 26 71M12 86Q12 72 20 63"
        fill="none"
        stroke="#DB6E97"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <HeartPatch transform="translate(132 146) rotate(12) scale(.8)" />
      <g transform="translate(108 78) rotate(5)">
        <Head />
        <Eye x={-24} />
        <Eye x={24} />
        <SmallSmile />
      </g>
    </>
  )
}

function Napping() {
  return (
    <>
      <g className="coco-breath">
        <clipPath id="coco-nap">
          <path d={NAP} />
        </clipPath>
        <path d={NAP} fill="#FFFAFC" />
        <ellipse cx="85" cy="128" rx="59" ry="43" fill="#E6D6DF" clipPath="url(#coco-nap)" />
        <HeartPatch transform="translate(160 130) rotate(16) scale(.8)" />
        <g transform="translate(80 124) rotate(-6) scale(.95)">
          <Head />
          <ClosedEyes />
          <SmallSmile />
        </g>
        {/* The tail, wrapped around the front */}
        <path
          d="M183 150C186 172 160 185 108 185C84 185 66 183 58 176C52 170 58 163 68 165C88 170 124 170 148 164C166 160 176 154 183 150Z"
          fill="#FFFAFC"
        />
        <path
          d="M183 150C174 155 164 160 148 164C124 170 88 170 68 165C58 163 52 170 58 176"
          fill="none"
          stroke="#CDB6C4"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      {/* Zz */}
      <path
        className="coco-zz"
        d="M136 62H148L136 76H148M160 36H176L160 54H176"
        fill="none"
        stroke="#DB6E97"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  )
}

// Holding a stitched cushion with the icon of the finished item on it
function Hugging({ icon }) {
  return (
    <>
      <LoafBody />
      <HeartPatch transform="translate(156 150) rotate(14) scale(.7)" />
      <g transform="translate(96 148)">
        <path
          d="M-32 4C-34-16-18-32 4-32C24-32 36-16 34 4C32 24 18 33-2 32C-20 31-31 20-32 4Z"
          fill="#CFC0EE"
          stroke="#7E6BB5"
          strokeWidth="2.5"
          strokeDasharray="5 4"
        />
        <g transform="translate(-18 -19)" color="#2B1E27">
          <Icon name={icon} size={36} />
        </g>
      </g>
      <Paw transform="translate(66 152) rotate(-14)" />
      <Paw transform="translate(127 152) rotate(14)" />
      <g transform="translate(98 80) rotate(-5)">
        <Head />
        <ClosedEyes />
        <SmallSmile />
      </g>
    </>
  )
}

function Jumping() {
  return (
    <>
      <g className="coco-jump">
        <g transform="translate(0 -6)">
          {/* Both arms in the air */}
          <path
            d="M58 136Q38 126 28 106M142 136Q162 126 172 106"
            fill="none"
            stroke="#FFFAFC"
            strokeWidth="25"
            strokeLinecap="round"
          />
          <LoafBody />
          <HeartPatch transform="translate(149 146) rotate(14) scale(.85)" />
          <PawPads transform="translate(27 106) rotate(-22) scale(1.15)" />
          <PawPads transform="translate(173 106) rotate(22) scale(1.15)" />
          <g transform="translate(100 82)">
            <HappyHead />
          </g>
        </g>
      </g>
      {/* The ground stays where it is, so the jump shows */}
      <path
        d="M62 187Q100 196 138 187"
        fill="none"
        stroke="#DB6E97"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="18 10"
      />
      <path transform="translate(22 52) rotate(-14) scale(.55)" d={HEART} fill="#E0A63A" />
      <path transform="translate(179 46) rotate(14) scale(.55)" d={HEART} fill="#5E9E6B" />
    </>
  )
}

const POSES = { sit: Sitting, nap: Napping, hug: Hugging, hello: Waving, joy: Jumping }

// Coco on a lavender blob. pose is one of the POSES above, and only "hug" needs an icon.
// aria-hidden makes screen readers skip the drawing.
export default function Coco({ pose, icon }) {
  const Pose = POSES[pose]
  return (
    <div className="coco" aria-hidden="true">
      <svg viewBox="0 10 200 200">
        <Pose icon={icon} />
      </svg>
    </div>
  )
}

// The two parts of Coco for the celebration: the head goes behind the rosette,
// and the paws go in front. Both use the same coordinates as coco-peek.svg.
export function PeekingHead() {
  return (
    <g transform="translate(100 40)">
      <HappyHead />
    </g>
  )
}

export function PeekingPaws() {
  return (
    <>
      <Paw transform="translate(58 92) rotate(-24)" />
      <Paw transform="translate(142 92) rotate(24)" />
    </>
  )
}
