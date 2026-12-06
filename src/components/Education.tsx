import { IMAGES } from '../constants/site'
import { COURSES, EDUCATION } from '../constants/education'
import Section from './Section'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="edu">
        <figure className="edu-photo">
          <img src={IMAGES.graduation.src} alt={IMAGES.graduation.alt} width={IMAGES.graduation.width} height={IMAGES.graduation.height} loading="lazy" />
        </figure>
        <div>
      <h3 className="edu-label">University</h3>
      <p className="edu-q">{EDUCATION.institution}</p>
      <p className="muted">{EDUCATION.qualification} · GPA {EDUCATION.gpa} / {EDUCATION.gpaMax}</p>
      <h3 className="edu-label">Courses &amp; certifications</h3>
      <ul className="courses">
        {COURSES.map((c) => (
          <li key={c.title}>{c.title}{c.provider ? ` · ${c.provider}` : ''}</li>
        ))}
      </ul>
        </div>
      </div>
    </Section>
  )
}
