import { HIGHLIGHTS } from '../constants/site'
import Section from './Section'

export default function Results() {
  return (
    <Section id="highlights" title="Results">
      <ul className="highlights">
        {HIGHLIGHTS.map(([big, small, desc]) => (
          <li key={big}>
            <p className="hl-figure"><strong>{big}</strong> <span>{small}</span></p>
            <p>{desc}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
