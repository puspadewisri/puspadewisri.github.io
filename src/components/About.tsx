import { ABOUT } from '../constants/site'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="prose prose-about">
        {ABOUT.map((p) => (<p key={p}>{p}</p>))}
      </div>
    </Section>
  )
}
