// Antique "lace" back, forest green on white: rings of petals and dots
// radiating from a plain medallion carrying the DM monogram.
const W = 250, H = 350, CX = W / 2, CY = H / 2
const F = 10 // white margin
const FX = F + 7 // inner frame
const TAU = Math.PI * 2

const n = (v: number) => +v.toFixed(2)
const polar = (r: number, a: number) => [n(CX + r * Math.cos(a)), n(CY + r * Math.sin(a))]

// Leaf-shaped petal along angle a, from radius r1 to r2, w wide at the middle
function lens(a: number, r1: number, r2: number, w: number) {
  const [x1, y1] = polar(r1, a), [x2, y2] = polar(r2, a)
  const m = (r1 + r2) / 2, d = Math.atan2(w, m)
  const [ax, ay] = polar(m / Math.cos(d), a + d), [bx, by] = polar(m / Math.cos(d), a - d)
  return `M${x1} ${y1}Q${ax} ${ay} ${x2} ${y2}Q${bx} ${by} ${x1} ${y1}Z`
}

// A ring of k petals with a smaller petal tucked between each pair
const petals = (k: number, r1: number, r2: number, w: number) =>
  Array.from({ length: k }, (_, i) => {
    const a = (i * TAU) / k, inset = (r2 - r1) * 0.2
    return lens(a, r1, r2, w) + lens(a + TAU / k / 2, r1 + inset, r2 - inset, w * 0.38)
  }).join('')

const dots = (k: number, r: number) => Array.from({ length: k }, (_, i) => polar(r, (i * TAU) / k))

// Alternating rings from the centre out: petals, dots, petals, dots...
const PETALS = petals(24, 54, 74, 4) + petals(36, 88, 114, 4.5) + petals(48, 128, 160, 5) + petals(64, 174, 214, 5.5)
const DOTS = [dots(40, 81), dots(56, 121), dots(72, 167), dots(88, 221)].flat()

export default function CardBack() {
  return (
    <svg className="back-art" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <defs>
        <clipPath id="cb-field">
          <rect x={FX} y={FX} width={W - 2 * FX} height={H - 2 * FX} />
        </clipPath>
      </defs>

      {/* white margin, green field */}
      <rect width={W} height={H} fill="var(--paper)" />
      <rect x={F} y={F} width={W - 2 * F} height={H - 2 * F} rx="5" fill="var(--felt)" />

      <g clipPath="url(#cb-field)">
        <path d={PETALS} fill="none" stroke="var(--paper)" strokeWidth=".5" />
        <g fill="var(--paper)">
          {DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.1" />)}
        </g>
      </g>

      {/* double frame */}
      <rect x={F + 3.5} y={F + 3.5} width={W - 2 * F - 7} height={H - 2 * F - 7} rx="2" fill="none" stroke="var(--paper)" strokeWidth="1" />
      <rect x={FX} y={FX} width={W - 2 * FX} height={H - 2 * FX} fill="none" stroke="var(--paper)" strokeWidth=".5" />

      {/* medallion */}
      <circle cx={CX} cy={CY} r="46" fill="var(--felt)" stroke="var(--paper)" strokeWidth="1.4" />
      <circle cx={CX} cy={CY} r="42" fill="none" stroke="var(--paper)" strokeWidth=".4" />
      <text x={CX} y={CY + 1} className="back-dm" textAnchor="middle" dominantBaseline="central" fill="var(--paper)">
        DM
      </text>
    </svg>
  )
}
