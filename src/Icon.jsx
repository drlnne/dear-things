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
  swap: (
    <>
      <path d="M5 9h14l-3.5-3" />
      <path d="M19 15H5l3.5 3" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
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
