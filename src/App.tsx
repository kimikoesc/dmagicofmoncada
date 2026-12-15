import { useEffect } from 'react'
import Card from './Card'
import Home from './Home'
import { parseCard } from './cards'

export default function App() {
  const card = parseCard(location.pathname)

  useEffect(() => {
    if (card) document.title = `${card.rank.toUpperCase()}${card.suit}`
  }, [card])

  if (card) return <Card {...card} />
  if (location.pathname === '/') return <Home />
  // Any other URL: empty table, so nothing gives the trick away
  return null
}
