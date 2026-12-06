import { CONTACT, LOCATION, RESUME } from '../constants/site'
import Section from './Section'

export default function Contact() {
  return (
    <Section id="contact" title="Let's work together">
      <p className="prose">Need someone who keeps purchasing, paperwork, and daily operations on track? Send me a message. I reply within one working day.</p>
      <div className="cta-row">
        {CONTACT.email && <a className="btn btn-primary" href={`mailto:${CONTACT.email}`}>Email me</a>}
        {CONTACT.linkedin && <a className="btn btn-primary" href={CONTACT.linkedin}>Message on LinkedIn</a>}
        <a className="btn btn-secondary" href={RESUME.href} download>{RESUME.label}</a>
      </div>
      <p className="muted">Based in {LOCATION}. Open to on-site and remote roles.</p>
    </Section>
  )
}
