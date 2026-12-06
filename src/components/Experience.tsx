import { EXPERIENCES } from '../constants/experience'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="jobs">
        {EXPERIENCES.map((job) => (
          <li key={job.company} className="job">
            <p className="job-period">{job.period}</p>
            <div>
              <h3>{job.position}</h3>
              <p className="job-company">{job.company} · {job.industry}</p>
              <ul className="bullets">
                {job.responsibilities.slice(0, 3).map((r) => (<li key={r}>{r}</li>))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
