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
        <div className="hero-portrait">
        <svg className="hero-shape" viewBox="0 0 400 440" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="hero-shape-b" d="M262 34c58 14 108 62 120 128 13 70-18 120-8 182 8 50-16 86-74 92-66 7-124-14-188-6-52 6-92-22-96-74-4-58 30-96 34-156 5-74 52-140 122-164 30-10 60-10 90-2z" />
          <path className="hero-shape-a" d="M214 60c64-6 122 34 140 98 16 58-6 104 2 160 7 52-14 96-70 108-60 13-110-6-168 2-50 7-86-24-82-76 4-50 34-82 36-136 2-80 66-150 142-156z" />
        </svg>
        <img src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} fetchPriority="high" />
        </div>
      </figure>
    </section>
  )
}
