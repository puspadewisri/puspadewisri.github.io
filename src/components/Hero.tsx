import { HERO, IMAGES, RESUME } from '../constants/site'

export default function Hero() {
  const { portrait } = IMAGES
  return (
    <section id="top" className="hero container" aria-labelledby="hero-title">
      <div className="hero-text">
        <h1 id="hero-title">{HERO.headline}</h1>
        <p className="lead">{HERO.intro}</p>
        <div className="cta-row">
          <a className="btn btn-primary" href="#contact">Work with me</a>
          <a className="btn btn-secondary" href={RESUME.href} download>{RESUME.label}</a>
        </div>
        <ul className="facts">
          {HERO.facts.map((f) => (<li key={f}>{f}</li>))}
        </ul>
      </div>
      <figure className="hero-figure">
        <img src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} fetchPriority="high" />
      </figure>
    </section>
  )
}
