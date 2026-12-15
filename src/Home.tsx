import CardBack from './CardBack'
import { CardFace } from './Card'
import './home.css'

// He posted on 12 Nov 2023 that he'd found magic 18 years earlier
const STARTED = 2005
const YEARS = new Date().getFullYear() - STARTED
const EMAIL = 'dmagicofmoncada@gmail.com'
const INSTAGRAM = 'https://www.instagram.com/dmagicofmoncada/'
const PHOTOS = [
  { src: '/photos/cards-on-the-steps.jpg', alt: 'D’Magic of Moncada sitting on outdoor steps, springing a deck of cards from hand to hand' },
]

export default function Home() {
  return (
    <main className="home">
      <header className="hero">
        <div className="hero-text">
          <h1>D'Magic <span>of</span> Moncada</h1>
          <p className="script">close-up magic in Okinawa</p>
          <p className="lead">
            Meet David. {YEARS} years of sleight of hand, from a magic shop in Queens, New York to performing all
            around the world.
          </p>
        </div>
        <div className="fan" aria-hidden="true">
          <div className="fan-card"><CardBack /></div>
          <div className="fan-card"><CardBack /></div>
          <div className="fan-card"><CardFace rank="3" suit="c" /></div>
        </div>
      </header>

      <ul className="facts">
        <li><b>{YEARS}</b> years of magic</li>
        <li><b>{STARTED}</b> found magic</li>
        <li><b>NY → JP</b> Queens to Okinawa</li>
      </ul>

      <section className="chapters" aria-label="About">
        <article className="chapter">
          <p className="where">Queens, New York · {STARTED}</p>
          <h2>Where it started</h2>
          <p>
            David discovered his passion for magic at Rogue Magic, a small magic shop in Queens. He was
            taught by Rogue, and he kept coming back after school to learn and practice.
          </p>
        </article>
        <article className="chapter">
          <p className="where">Around the world</p>
          <h2>On the road</h2>
          <p>
            He started performing in New York as a kid. Once he began traveling and living overseas, his
            magic came with him, and he's performed for audiences all around the world.
          </p>
        </article>
        <article className="chapter">
          <p className="where">Okinawa, Japan · Now</p>
          <h2>Where you'll find him</h2>
          <p>
            These days he performs for kids and at events, and he loves heading out to bars and doing
            impromptu magic for whoever's there. He always has his magic on him. He currently lives in Okinawa.
          </p>
        </article>
      </section>

      <section className="photos" aria-label="Photos">
        {PHOTOS.map(({ src, alt }) => (
          <figure key={src}>
            <img src={src} alt={alt} loading="lazy" />
          </figure>
        ))}
      </section>

      <section className="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Ready for some magic?</h2>
        <p>For kids' parties, events, or just a question about a trick.</p>
        <div className="contact-links">
          <a href={`mailto:${EMAIL}`}><span>Email</span><b>{EMAIL}</b></a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer"><span>Instagram</span><b>@dmagicofmoncada</b></a>
        </div>
      </section>

      <footer className="sign-off">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" fill="var(--felt)" stroke="var(--cream)" strokeWidth="2" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="var(--cream)" strokeWidth=".8" />
          <text x="50" y="51" textAnchor="middle" dominantBaseline="central" className="back-dm" style={{ fontSize: 30 }} fill="var(--cream)">DM</text>
        </svg>
        <p>David Moncada</p>
      </footer>
    </main>
  )
}
