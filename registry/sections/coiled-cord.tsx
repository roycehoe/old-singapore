type Point = [x: number, y: number]
type Curve = [Point, Point, Point, Point]

/** The line the cord follows, as three Bezier curves: down from the top, round a loop, out to the right. */
const CORD_PATH: Curve[] = [
  [
    [150, -10],
    [140, 50],
    [150, 110],
    [110, 165],
  ],
  [
    [110, 165],
    [80, 205],
    [20, 200],
    [24, 160],
  ],
  [
    [24, 160],
    [28, 120],
    [110, 130],
    [200, 70],
  ],
]
const COIL_GAP = 6.2

function pointOnCurve(
  [start, firstBend, secondBend, end]: Curve,
  t: number
): Point {
  const at = (axis: 0 | 1) =>
    (1 - t) ** 3 * start[axis] +
    3 * (1 - t) ** 2 * t * firstBend[axis] +
    3 * (1 - t) * t ** 2 * secondBend[axis] +
    t ** 3 * end[axis]
  return [at(0), at(1)]
}

/** Walks along the path and places one coil, turned to face along it, every COIL_GAP units. */
function placeCoils() {
  const points = CORD_PATH.flatMap((curve) =>
    Array.from({ length: 200 }, (_, step) => pointOnCurve(curve, step / 200))
  )
  const coils: string[] = []
  let travelled = COIL_GAP
  for (let i = 0; i < points.length - 1; i++) {
    const [x, y] = points[i]
    const [nextX, nextY] = points[i + 1]
    travelled += Math.hypot(nextX - x, nextY - y)
    if (travelled < COIL_GAP) continue
    travelled = 0
    const angle = (Math.atan2(nextY - y, nextX - x) * 180) / Math.PI
    coils.push(
      `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(0)})`
    )
  }
  return coils
}

const COILS = placeCoils()

/** The phone's coiled cord. Decorative, so screen readers skip it. */
export function CoiledCord({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 190 250" aria-hidden="true" className={className}>
      {COILS.map((transform) => (
        <g key={transform} transform={transform}>
          <ellipse
            rx="4.4"
            ry="8.8"
            transform="rotate(16)"
            fill="#34312f"
            stroke="#1f1916"
            strokeWidth="0.9"
          />
          <path
            d="M1.8-6C3.2-3 2.8 1 1.3 4.5"
            fill="none"
            stroke="#7d7873"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  )
}
