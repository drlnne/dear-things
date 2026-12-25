// Simple line icons. They take the color of the text around them.
const shapes = {
  clothes: (
    <>
      <path d="M9.8 5.6A2.2 2.2 0 1 1 13 7.5c-.6.3-1 .8-1 1.5v.8" />
      <path d="M12 9.8 3.7 15.9c-1 .8-.5 2.3.8 2.3h15c1.3 0 1.8-1.5.8-2.3L12 9.8Z" />
    </>
  ),
  beauty: (
    <>
      <path d="M9.5 3h5" />
      <path d="M9.8 8.5V5.8h4.4v2.7" />
      <rect x="7" y="8.5" width="10" height="12.5" rx="3" />
    </>
  ),
  tech: (
    <>
      <path d="M4 15v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6.5" rx="2" />
      <rect x="17" y="14" width="4" height="6.5" rx="2" />
    </>
  ),
  stationery: (
    <>
      <path d="m4 20 1.2-4.8L16.4 4a2 2 0 0 1 2.8 0l.8.8a2 2 0 0 1 0 2.8L8.8 18.8 4 20Z" />
      <path d="m14 6.4 3.6 3.6" />
    </>
  ),
  swap: (
    <>
      <path d="M5 9h14l-3.5-3" />
      <path d="M19 15H5l3.5 3" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  back: <path d="m15 5-7 7 7 7" />,
  next: <path d="m9 5 7 7-7 7" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  sort: <path d="M8 19V5M4.5 8.5 8 5l3.5 3.5M16 5v14M12.5 15.5 16 19l3.5-3.5" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="3" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="6.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 2.8v2.7M12 18.5v2.7M2.8 12h2.7M18.5 12h2.7M5.5 5.5l1.9 1.9M16.6 16.6l1.9 1.9M5.5 18.5l1.9-1.9M16.6 7.4l1.9-1.9" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="15" rx="4" />
      <path d="M4 10.5h16M8.5 3v4M15.5 3v4" />
    </>
  ),
  timer: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M9.5 3h5M12 9.8v3.7l2.4 1.6" />
    </>
  ),
  // These two are filled in, not just outlined
  heart: (
    <path
      fill="currentColor"
      d="M12 19.5S4.5 15 4.5 9.7A4 4 0 0 1 12 7.8a4 4 0 0 1 7.5 1.9c0 5.3-7.5 9.8-7.5 9.8Z"
    />
  ),
  star: (
    <path fill="currentColor" d="M12 3.5q1.5 7 8.5 8.5-7 1.5-8.5 8.5-1.5-7-8.5-8.5 7-1.5 8.5-8.5Z" />
  ),
  money: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9.2a3.7 3.7 0 1 0 0 5.6M8 11h4.5M8 13h4.5" />
    </>
  ),
  mind: (
    <path d="M12 19.5S4.5 15 4.5 9.7A4 4 0 0 1 12 7.8a4 4 0 0 1 7.5 1.9c0 5.3-7.5 9.8-7.5 9.8Z" />
  ),
  people: (
    <>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M3 19c0-3.5 2.5-5.5 6-5.5s6 2 6 5.5" />
      <circle cx="17" cy="9.5" r="2.5" />
      <path d="M17.5 14.5c2.2.2 3.5 1.7 3.5 4" />
    </>
  ),
  planet: (
    <>
      <path d="M5.5 18.5C4 10.5 9 5 19 5c0 10-5.5 15-13.5 13.5Z" />
      <path d="M5.5 18.5c2-3.5 4.5-6 8-8" />
    </>
  ),
  items: (
    <>
      <circle cx="7.5" cy="7.5" r="3.5" />
      <circle cx="16.5" cy="7.5" r="3.5" />
      <circle cx="7.5" cy="16.5" r="3.5" />
      <circle cx="16.5" cy="16.5" r="3.5" />
    </>
  ),
  finished: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.2 2.4 2.4 4.6-4.8" />
    </>
  ),
}

export default function Icon({ name, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  )
}
