import { useEffect } from 'react'
import Card from './Card'
import { parseCard } from './cards'

export default function App() {
  const card = parseCard(location.pathname)

  useEffect(() => {
    if (card) document.title = `${card.rank.toUpperCase()}${card.suit}`
  }, [card])

  // Unknown URL: empty felt, so nothing gives the trick away
  return card ? <Card {...card} /> : null
}
