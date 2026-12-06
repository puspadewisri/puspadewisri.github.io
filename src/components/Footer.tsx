import { NAME, SITE_TAGLINE } from '../constants/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <p className="footer-name">{NAME}</p>
        <p className="muted">{SITE_TAGLINE} · © {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
