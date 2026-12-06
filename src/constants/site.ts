export const NAME = 'Putu Sri Puspadewi'
export const BRAND = 'SRI PUSPADEWI'
export const LOCATION = 'Bali, Indonesia'
export const SITE_TAGLINE = 'Administration · Procurement · Business Operations'

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'expertise', label: 'Skills' },
  { id: 'highlights', label: 'Results' },
  { id: 'contact', label: 'Contact' },
] as const

/** All image paths live here so real photos can replace placeholders in one place. */
const base = import.meta.env.BASE_URL
/** Put the PDF at public/resume/ with this name. */
export const RESUME = { href: `${base}resume/putu-sri-puspadewi-resume.pdf`, label: 'Download resume' }

export const IMAGES = {
  portrait: {
    src: `${base}images/profile/putu-sri-puspadewi-portrait.webp`,
    alt: 'Portrait of Putu Sri Puspadewi smiling with arms crossed, wearing a black blazer and white shirt against a burgundy background',
    width: 1448,
    height: 1086,
  },
  graduation: {
    src: `${base}images/profile/graduation.webp`,
    alt: 'Putu Sri Puspadewi in a graduation gown and cap, holding her diploma and a bouquet in front of a carved Balinese relief',
    width: 1024,
    height: 1536,
  },
  // Set `src` once a real photograph exists in public/images/certificates/.
  certificates: {
    src: '' as string,
    alt: 'Photograph of course certificates',
    label: 'CERTIFICATE PHOTOGRAPH - IMAGE NEEDED',
  },
}

export const HERO = {
  headline: 'Connecting People, Processes, and Operations.',
  intro:
    'I help hotels, developers, and manufacturers keep suppliers, stock, and paperwork in order. Six roles across five industries, with accurate records and on-time follow-up.',
  facts: ['Based in Bali', 'Procurement & Admin', 'Business Operations'],
}

export const ABOUT = [
  'I work behind the scenes: sourcing suppliers, comparing quotes, tracking stock, and keeping documents audit-ready. When the details are handled, managers get time back.',
  'My Electrical Engineering background makes me structured and careful with detail. I leave every process easier to follow than I found it.',
]

export const EXPERTISE = [
  ['Procurement', 'Quotations, purchase orders, and delivery follow-up.'],
  ['Supplier sourcing', 'Vendor research and price and spec comparison.'],
  ['Inventory', 'Stock records and reconciliation against physical counts.'],
  ['Admin & reporting', 'Document control, invoices, and management reports.'],
  ['Executive assistance', 'Scheduling, meetings, and partner communication.'],
  ['Recruitment support', 'Screening, interviews, onboarding, and shift plans.'],
] as const

export const HIGHLIGHTS = [
  ['G20 2022', 'Nusa Dua, Bali', 'Assisted with electrical infrastructure support for the 2022 G20 Presidency during an internship at PLN UP3 Bali Selatan.'],
  ['People', 'recruitment coordination', 'Supported candidate screening, interview scheduling, employee shift scheduling, and onboarding at Etu Coffee Bali.'],
  ['Client relations', 'director support', 'Coordinated communication, meetings, and follow-up with more than 90 clients and potential business partners at Etu Coffee Bali.'],
  ['Orlansoft', 'inventory and stock reconciliation', 'Reconciled physical stock against system records and prepared daily inventory and management dashboard reports at Bali Hai Brewery.'],
  ['Procurement', 'supplier sourcing', 'Researched vendors, requested quotations, and compared specifications and pricing to support purchasing for real estate projects at Nirvana Bali.'],
] as const

// Verified contact details only. Empty values are not rendered.
export const CONTACT = {
  email: '',
  linkedin: '', // full URL, e.g. https://www.linkedin.com/in/…
}
