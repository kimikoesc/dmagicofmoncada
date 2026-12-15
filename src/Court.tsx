// Double-headed court figure for J / Q / K. The bust is drawn once in the top
// half (enlarged and cropped at the waist) and repeated rotated 180°.
// Robe takes the suit colour (currentColor) with a brocade of tiny suit marks;
// trims use the deck's forest green and gold.
const W = 160, H = 230
const INK = 'var(--black)'
const mirror = (pts: number[][]) => [...pts, ...pts.map(([x, y]) => [160 - x, y])]

const L_TRIM = 'M12 132C16 102 34 89 60 85L64 93C42 97 28 108 25 132Z'
const R_TRIM = 'M148 132C144 102 126 89 100 85L96 93C118 97 132 108 135 132Z'

function Crown({ rank }: { rank: string }) {
  if (rank === 'k')
    return (
      <g stroke={INK} strokeWidth="1" strokeLinejoin="round">
        <path d="M61 31L59 13L69 22L80 8L91 22L101 13L99 31Z" fill="var(--ochre)" />
        <path d="M80 10V30M70 22L72 30M90 22L88 30" fill="none" strokeWidth=".5" />
        {[59, 101].map((x) => <circle key={x} cx={x} cy="12" r="2.2" fill="var(--paper)" />)}
        <rect x="59" y="29" width="42" height="8" rx="1" fill="var(--ochre)" />
        {[66, 73, 87, 94].map((x) => <circle key={x} cx={x} cy="33" r="1.2" fill="var(--paper)" strokeWidth=".5" />)}
        <path d="M80 30.5L83 33L80 35.5L77 33Z" fill="currentColor" />
      </g>
    )
  if (rank === 'q')
    return (
      <g stroke={INK} strokeWidth="1" strokeLinejoin="round">
        <path d="M64 37L96 37L95 26L88 31L84 22L80 27L76 22L72 31L65 26Z" fill="var(--ochre)" />
        {[[65, 25], [76, 21], [84, 21], [95, 25]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.6" fill="var(--paper)" strokeWidth=".6" />)}
        <path d="M80 14C83 18 83 21 80 24C77 21 77 18 80 14Z" fill="var(--ochre)" />
        <path d="M80 30L82.5 33L80 36L77.5 33Z" fill="currentColor" />
      </g>
    )
  // Jack: green cap, gold band, white plume
  return (
    <g stroke={INK} strokeWidth="1" strokeLinejoin="round">
      <path d="M96 33C106 18 118 8 132 2C130 10 124 16 118 18C124 18 128 16 130 14C124 26 112 32 100 38Z" fill="var(--paper)" />
      <path d="M100 35C110 24 120 14 129 6" fill="none" strokeWidth=".6" />
      <path d="M58 39C58 20 102 20 102 39C92 35 68 35 58 39Z" fill="var(--felt)" />
      <path d="M58 39C68 35 92 35 102 39L102 43C92 39 68 39 58 43Z" fill="var(--ochre)" />
      {[66, 80, 94].map((x) => <circle key={x} cx={x} cy={x === 80 ? 38.5 : 39.5} r="1.3" fill="currentColor" strokeWidth=".5" />)}
    </g>
  )
}

// What each figure holds, drawn in front of the shoulder
function Prop({ rank }: { rank: string }) {
  if (rank === 'k')
    return (
      <g stroke={INK} strokeWidth="1" strokeLinejoin="round">
        <path d="M23 80V12L27 4L31 12V80Z" fill="var(--paper)" />
        <path d="M27 10V78" strokeWidth=".5" />
        <path d="M15 80H39L37 85H17Z" fill="var(--ochre)" />
        <rect x="24.5" y="85" width="5" height="14" fill="var(--hair)" />
        <ellipse cx="27" cy="94" rx="7" ry="5.5" fill="var(--skin)" />
        <path d="M22 92.5H32M22 95.5H32" strokeWidth=".5" />
      </g>
    )
  if (rank === 'q')
    return (
      <g stroke={INK} strokeWidth="1" strokeLinejoin="round">
        <path d="M131 56C129 70 130 84 132 94" fill="none" stroke="var(--felt)" strokeWidth="1.8" />
        <path d="M130 74C122 70 120 64 121 62C127 63 130 68 130 74ZM131 66C137 61 141 61 143 62C141 67 136 68 131 66Z" fill="var(--felt)" strokeWidth=".7" />
        <circle cx="131" cy="52" r="8" fill="var(--rouge)" />
        <path d="M131 46C135 47 136 52 133 55C130 57 127 54 128 51C129 49 131 49 132 51" fill="none" strokeWidth=".7" />
        <path d="M124 49C126 45 129 44 131 44M138 49C136 45 133 44 131 44" fill="none" strokeWidth=".6" />
        <ellipse cx="132" cy="94" rx="7" ry="5.5" fill="var(--skin)" />
        <path d="M127 92.5H137M127 95.5H137" strokeWidth=".5" />
      </g>
    )
  // Jack: halberd
  return (
    <g stroke={INK} strokeWidth="1" strokeLinejoin="round">
      <rect x="24.5" y="8" width="5" height="92" fill="var(--hair)" />
      <path d="M27 0L30.5 9H23.5Z" fill="var(--paper)" />
      <path d="M29.5 14C40 14 44 22 42 32C38 28 34 27 29.5 28Z" fill="var(--paper)" />
      <path d="M24.5 16L16 20L24.5 24Z" fill="var(--paper)" />
      <rect x="23" y="29" width="8" height="3" fill="var(--ochre)" />
      <ellipse cx="27" cy="94" rx="7" ry="5.5" fill="var(--skin)" />
      <path d="M22 92.5H32M22 95.5H32" strokeWidth=".5" />
    </g>
  )
}

function Bust({ rank, id }: { rank: string; id: string }) {
  const hair = rank === 'k' ? 'var(--silver)' : 'var(--hair)'
  const ermine = mirror([[20, 114], [28, 104], [40, 97], [33, 113], [52, 91]])
  return (
    <g stroke={INK} strokeWidth="1" strokeLinejoin="round">
      {/* robe with brocade, then shoulder trims (ermine for the king) */}
      <path d="M12 132C16 102 34 89 60 85H100C126 89 144 102 148 132Z" fill="currentColor" />
      <path d="M12 132C16 102 34 89 60 85H100C126 89 144 102 148 132Z" fill={`url(#${id}-brocade)`} stroke="none" />
      <path d={L_TRIM + R_TRIM} fill={rank === 'k' ? 'var(--paper)' : 'var(--felt)'} />
      {rank === 'k' ? (
        ermine.map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y - 2}L${x + 1.3} ${y + 2}L${x} ${y + 1}L${x - 1.3} ${y + 2}Z`} fill={INK} stroke="none" />)
      ) : (
        <path d="M26 128C29 110 40 100 62 96M134 128C131 110 120 100 98 96" fill="none" stroke="var(--ochre)" strokeWidth="1.2" strokeDasharray="2 2" />
      )}

      {/* gold front panel with a jewelled lattice */}
      <path d="M67 85H93L99 132H61Z" fill="var(--ochre)" />
      <path d="M68 92L94 118M92 92L66 118M70 104L80 94L90 104L80 114Z" fill="none" strokeWidth=".5" />
      {[[80, 94], [80, 104], [80, 114]].map(([x, y], i) => (
        <path key={y} d={`M${x} ${y - 3}L${x + 3} ${y}L${x} ${y + 3}L${x - 3} ${y}Z`} fill={i === 1 ? 'var(--felt)' : 'currentColor'} strokeWidth=".7" />
      ))}

      {/* queen's long hair falls behind the face */}
      {rank === 'q' && <path d="M62 40C50 60 52 94 60 104L72 94C64 80 64 58 68 46ZM98 40C110 60 108 94 100 104L88 94C96 80 96 58 92 46Z" fill={hair} />}

      <rect x="73" y="68" width="14" height="14" fill="var(--skin)" />
      {/* pleated ruff, with lace edge */}
      <ellipse cx="80" cy="85" rx="26" ry="6.5" fill="var(--paper)" />
      <ellipse cx="80" cy="85" rx="26" ry="6.5" fill="none" strokeWidth="1.6" strokeDasharray=".1 3" strokeLinecap="round" />
      <path d="M62 82V88M68 80V90M74 79V91M80 79V91M86 79V91M92 80V90M98 82V88" strokeWidth=".5" />
      {/* queen's pearls, king's chain */}
      {rank === 'q' && <path d="M64 92Q80 104 96 92" fill="none" stroke="var(--paper)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray=".1 3.4" />}
      {rank === 'k' && <path d="M60 92Q80 108 100 92" fill="none" stroke="var(--ochre)" strokeWidth="1.8" strokeDasharray="2.5 1.5" />}

      {/* face */}
      <ellipse cx="80" cy="54" rx="16" ry="20" fill="var(--skin)" />
      <path d="M64 56C63 53 64 51 65 51M96 56C97 53 96 51 95 51" fill="none" strokeWidth=".6" />
      <circle cx="71" cy="61" r="2.6" fill="var(--rouge)" fillOpacity=".3" stroke="none" />
      <circle cx="89" cy="61" r="2.6" fill="var(--rouge)" fillOpacity=".3" stroke="none" />
      <path d="M69.5 47Q74 44.5 77.5 47M82.5 47Q86 44.5 90.5 47" fill="none" />
      <path d="M71 51.5Q74 49.5 77 51.5Q74 53.5 71 51.5ZM83 51.5Q86 49.5 89 51.5Q86 53.5 83 51.5Z" fill="var(--paper)" strokeWidth=".6" />
      <circle cx="74" cy="51.5" r="1.2" fill={INK} stroke="none" />
      <circle cx="86" cy="51.5" r="1.2" fill={INK} stroke="none" />
      {rank === 'q' && <path d="M70.5 50.5L69.5 49.5M89.5 50.5L90.5 49.5" strokeWidth=".6" />}
      <path d="M80 52L78 60Q79.5 61 81.5 60" fill="none" strokeWidth=".8" />
      {rank === 'q' ? (
        <path d="M76 66Q78 64.5 80 65.5Q82 64.5 84 66Q80 69 76 66Z" fill="var(--rouge)" strokeWidth=".6" />
      ) : (
        <path d="M76.5 66Q80 68 83.5 66" fill="none" strokeWidth=".8" />
      )}

      {/* hair, beard and moustaches */}
      {rank === 'k' && (
        <>
          <path d="M64 44C56 54 57 68 63 74L66 68C64 60 64 52 66 46ZM96 44C104 54 103 68 97 74L94 68C96 60 96 52 94 46Z" fill={hair} />
          <path d="M64 62C63 84 74 96 80 100C86 96 97 84 96 62C92 70 86 73 80 73C74 73 68 70 64 62Z" fill={hair} />
          <path d="M70 76C72 84 76 90 80 94M90 76C88 84 84 90 80 94M80 78V96" fill="none" strokeWidth=".5" />
          <path d="M68 63C74 59 79 61 80 63.5C81 61 86 59 92 63C88 65 82 66 80 65C78 66 72 65 68 63Z" fill={hair} strokeWidth=".7" />
        </>
      )}
      {rank === 'q' && (
        <>
          <path d="M64 46C64 31 96 31 96 46C90 39 70 39 64 46Z" fill={hair} />
          {[64, 96].map((x) => <circle key={x} cx={x} cy="63" r="1.8" fill="var(--paper)" strokeWidth=".6" />)}
        </>
      )}
      {rank === 'j' && (
        <>
          <path d="M62 44C56 56 58 70 64 75C67 66 66 54 70 47ZM98 44C104 56 102 70 96 75C93 66 94 54 90 47Z" fill={hair} />
          <path d="M60 60C58 64 59 68 62 70M100 60C102 64 101 68 98 70" fill="none" strokeWidth=".5" />
          <path d="M74 63.5C77 62 79 62.5 80 63.5C81 62.5 83 62 86 63.5C88 63 89 62 89.5 61M74 63.5C72 63 71 62 70.5 61" fill="none" stroke={hair} strokeWidth="1.4" />
        </>
      )}

      <Crown rank={rank} />
      <Prop rank={rank} />
    </g>
  )
}

export default function Court({ rank, glyph }: { rank: string; glyph: string }) {
  const id = `court-${rank}`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <rect width={W} height={H / 2} />
        </clipPath>
        {/* brocade: small suit marks on a diamond grid */}
        <pattern id={`${id}-brocade`} width="10" height="10" patternUnits="userSpaceOnUse">
          <g fill="var(--paper)" fillOpacity=".4" fontSize="5" textAnchor="middle">
            <text x="0" y="1.8">{glyph}</text>
            <text x="10" y="1.8">{glyph}</text>
            <text x="5" y="6.8">{glyph}</text>
            <text x="0" y="11.8">{glyph}</text>
            <text x="10" y="11.8">{glyph}</text>
          </g>
        </pattern>
      </defs>
      {[0, 180].map((deg) => (
        <g key={deg} clipPath={`url(#${id})`} transform={`rotate(${deg} ${W / 2} ${H / 2})`}>
          <g transform="translate(80 -8) scale(1.05) translate(-80 0)"><Bust rank={rank} id={id} /></g>
          <text x="143" y="20" fontSize="14" textAnchor="middle" fill="currentColor">{glyph}</text>
        </g>
      ))}
      <path d={`M0 ${H / 2}H${W}`} stroke={INK} strokeWidth="1" />
    </svg>
  )
}
