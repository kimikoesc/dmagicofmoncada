import { SUITS, PIPS, type CardId } from './cards'

function Index({ label, glyph, corner }: { label: string; glyph: string; corner: 'tl' | 'br' }) {
  return (
    <div className={`idx ${corner}`}>
      <b>{label}</b>
      <i>{glyph}</i>
    </div>
  )
}

function Center({ rank, label, glyph }: { rank: string; label: string; glyph: string }) {
  if (rank === 'a') return <span className="pip ace" style={{ left: '50%', top: '50%' }}>{glyph}</span>
  if ('jqk'.includes(rank))
    return (
      <div className="face">
        <b>{label}</b>
        <i>{glyph}</i>
      </div>
    )
  return (
    <>
      {PIPS[rank].map(([x, y], i) => (
        <span key={i} className={`pip${y > 0.5 ? ' upside' : ''}`} style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>
          {glyph}
        </span>
      ))}
    </>
  )
}

export default function Card({ rank, suit }: CardId) {
  const { glyph, color, name } = SUITS[suit]
  const label = rank.toUpperCase()
  return (
    <div className="stage">
      <p className="ask">...is this your card?</p>
      <div className="scene" role="img" aria-label={`${label} of ${name}`}>
        <div className="turn">
          <div className="back"><span className="mono">DM</span></div>
          <div className={`card ${color}`}>
            <Index label={label} glyph={glyph} corner="tl" />
            <Center rank={rank} label={label} glyph={glyph} />
            <Index label={label} glyph={glyph} corner="br" />
          </div>
        </div>
      </div>
    </div>
  )
}
