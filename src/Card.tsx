import CardBack from './CardBack'
import Court from './Court'
import { SUITS, PIPS, type CardId } from './cards'

function Index({ label, glyph, corner }: { label: string; glyph: string; corner: 'tl' | 'br' }) {
  return (
    <div className={`idx ${corner}`}>
      <b>{label}</b>
      <i>{glyph}</i>
    </div>
  )
}

function Center({ rank, glyph }: { rank: string; glyph: string }) {
  if (rank === 'a') return <span className="pip ace" style={{ left: '50%', top: '50%' }}>{glyph}</span>
  if ('jqk'.includes(rank))
    return (
      <div className="face">
        <Court rank={rank} glyph={glyph} />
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

export function CardFace({ rank, suit }: CardId) {
  const { glyph, color } = SUITS[suit]
  const label = rank.toUpperCase()
  return (
    <div className={`card ${color}`}>
      <Index label={label} glyph={glyph} corner="tl" />
      <Center rank={rank} glyph={glyph} />
      <Index label={label} glyph={glyph} corner="br" />
    </div>
  )
}

export default function Card({ rank, suit }: CardId) {
  return (
    <div className="stage">
      <p className="ask">...is this your card?</p>
      <div className="scene" role="img" aria-label={`${rank.toUpperCase()} of ${SUITS[suit].name}`}>
        <div className="turn">
          <div className="back"><CardBack /></div>
          <CardFace rank={rank} suit={suit} />
        </div>
      </div>
    </div>
  )
}
