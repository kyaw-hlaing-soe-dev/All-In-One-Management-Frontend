export function TelegramMascot() {
  return (
    <svg viewBox="0 0 106 92" className="mb-2 w-20 sm:w-24" aria-hidden="true">
      <ellipse cx="49" cy="82" rx="24" ry="3" fill="#d4e5ef" />
      <g
        className="telegram-mascot-body"
        stroke="#17486a"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M32 63q-14 12-18 1t-7-4" fill="none" />
        <path d="m40 71-3 7h-6m25-7 4 7h6" fill="none" />
        <g className="telegram-mascot-hand">
          <path d="M61 59q16 2 19-19" fill="none" strokeWidth="6" />
          <path
            d="m78 43-6-6q-2-4 1-4l5 3-1-10q1-4 4-1l2 8 3-8q3-3 4 1l-2 10 4-3q4-1 3 3l-7 8q-5 5-10-1Z"
            fill="#bdeeff"
          />
        </g>
        <rect x="31" y="49" width="34" height="24" rx="10" fill="#259ed5" />
        <path d="m38 61 19-7-5 14-5-5-4 2 1-5" fill="white" stroke="none" />
        <path d="m47 24-3-9" />
        <circle cx="43" cy="13" r="4" fill="#49bdec" />
        <rect x="16" y="31" width="60" height="15" rx="7" fill="#259ed5" />
        <rect x="22" y="23" width="48" height="31" rx="14" fill="#d9f6ff" />
        <rect x="28" y="29" width="36" height="19" rx="9" fill="#17486a" stroke="none" />
        <path d="M34 39q3-6 6 0m10 0q3-6 6 0" stroke="#fff" fill="none" />
      </g>
    </svg>
  )
}
