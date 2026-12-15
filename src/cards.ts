// ︎ forces text glyphs so iOS doesn't draw the suit as an emoji
export type SuitKey = 'h' | 'd' | 'c' | 's'
export type Rank = 'a' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'j' | 'q' | 'k'
export type CardId = { rank: Rank; suit: SuitKey }

export const SUITS: Record<SuitKey, { glyph: string; color: 'red' | 'black'; name: string }> = {
  h: { glyph: '♥︎', color: 'red', name: 'Hearts' },
  d: { glyph: '♦︎', color: 'red', name: 'Diamonds' },
  c: { glyph: '♣︎', color: 'black', name: 'Clubs' },
  s: { glyph: '♠︎', color: 'black', name: 'Spades' },
}

const L = 0.32, C = 0.5, R = 0.68, T = 0.2, M = 0.5, B = 0.8
export const PIPS: Record<string, [number, number][]> = {
  2: [[C, T], [C, B]],
  3: [[C, T], [C, M], [C, B]],
  4: [[L, T], [R, T], [L, B], [R, B]],
  5: [[L, T], [R, T], [C, M], [L, B], [R, B]],
  6: [[L, T], [R, T], [L, M], [R, M], [L, B], [R, B]],
  7: [[L, T], [R, T], [C, 0.35], [L, M], [R, M], [L, B], [R, B]],
  8: [[L, T], [R, T], [C, 0.35], [L, M], [R, M], [C, 0.65], [L, B], [R, B]],
  9: [[L, T], [R, T], [L, 0.4], [R, 0.4], [C, M], [L, 0.6], [R, 0.6], [L, B], [R, B]],
  10: [[L, T], [R, T], [C, 0.3], [L, 0.4], [R, 0.4], [L, 0.6], [R, 0.6], [C, 0.7], [L, B], [R, B]],
}

// "/4h", "/10s", "/qd" (case-insensitive) -> { rank: '4', suit: 'h' } or null
export function parseCard(pathname: string): CardId | null {
  const code = decodeURIComponent(pathname).split('/').filter(Boolean).pop()?.toLowerCase() ?? ''
  const m = /^(a|[2-9]|10|j|q|k)([hdcs])$/.exec(code)
  return m ? { rank: m[1] as Rank, suit: m[2] as SuitKey } : null
}
