import { EXPERTISE } from '../constants/site'
import Section from './Section'

export default function Expertise() {
  return (
    <Section id="expertise" title="What I do">
      <dl className="expertise">
        {EXPERTISE.map(([t, d]) => (
          <div key={t}>
            <dt>{t}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
