import * as React from "react"

/** Solid pictograms in the style of the phone's instruction card. They take the colour of the text around them. */
function Pictogram({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 64 68" fill="currentColor" aria-hidden="true">
      {children}
    </svg>
  )
}

function CupShape() {
  return (
    <>
      <path d="M12 22h34v17q0 15-17 15t-17-15z" />
      <path
        d="M46 26h6q7 0 7 8t-9 8h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path d="M6 58h46v4H6z" />
    </>
  )
}

export function CupPictogram() {
  return (
    <Pictogram>
      <CupShape />
      <path
        d="M21 4q5 5 0 12M30 4q5 5 0 12M39 4q5 5 0 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </Pictogram>
  )
}

export function SpeakPictogram() {
  return (
    <Pictogram>
      <path d="M16 11q8-8 12-8 2 0 4 2 2-2 4-2 4 0 12 8-7 9-16 9t-16-9z" />
      <path
        d="M19 11q13 3 26 0"
        fill="none"
        stroke="var(--card)"
        strokeWidth="2.2"
      />
      {[0, 1, 2, 3, 4, 5, 6].map((wave) => (
        <path
          key={wave}
          d={`M${26 - wave * 2.6} ${27 + wave * 6}q${6 + wave * 2.6} ${2.4 + wave * 0.4} ${12 + wave * 5.2} 0`}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
      ))}
    </Pictogram>
  )
}

export function PayPictogram() {
  return (
    <Pictogram>
      <path d="M27 0h10v9h8L32 22 19 9h8z" />
      <path d="M14.5 52a18.5 18.5 0 1 1 35 0z" />
      <path d="M4 55h8v2.5h40V55h8v8H4z" />
    </Pictogram>
  )
}

export function CollectPictogram() {
  return (
    <Pictogram>
      <g transform="translate(0 2)">
        <CupShape />
      </g>
      <path d="M29 0 41 12h-7v8H24v-8h-7z" />
    </Pictogram>
  )
}
