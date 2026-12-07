export type Experience = {
  company: string
  entity?: string
  position: string
  period: string
  industry: string
  type: 'Employment' | 'Internship'
  summary: string
  responsibilities: string[]
}

export const EXPERIENCES: Experience[] = [
  {
    company: 'Nirvana Bali',
    entity: 'PT. Global Development Group',
    position: 'Procurement Real Estate Admin & Purchasing Support',
    period: 'Oct 2026 - Present',
    industry: 'Real Estate',
    type: 'Employment',
    summary:
      'Manage procurement administration and purchasing coordination for real estate development projects, covering supplier sourcing, quotation evaluation, purchasing documentation, and delivery follow-ups.',
    responsibilities: [
      'Conduct supplier research and identify potential vendors based on product specifications, quality, availability, and pricing.',
      'Request, review, and compare supplier quotations to support purchasing decisions and cost evaluation.',
      'Coordinate with vendors regarding product specifications, availability, pricing, and delivery schedules.',
      'Handle purchasing administration for project materials, furniture, equipment, and operational requirements.',
      'Prepare and organize purchase orders, contracts, invoices, delivery notes, and payment documentation.',
      'Coordinate procurement documentation and follow-ups with finance, warehouse, receiving, and project teams.',
    ],
  },
  {
    company: 'Palma Islands Indonesia',
    entity: 'PT. Next Stepping Stone',
    position: 'Administrative Assistant',
    period: 'Apr 2026 - Aug 2026',
    industry: 'Hospitality',
    type: 'Employment',
    summary:
      'Managed administrative and operational support for villa and hospitality activities, including guest coordination, booking administration, purchasing, inventory monitoring, and expense tracking.',
    responsibilities: [
      'Managed guest inquiries, reservation coordination, and villa viewing arrangements.',
      'Maintained property databases, booking records, administrative documents, and operational spreadsheets.',
      'Coordinated daily operational requirements with housekeeping teams, including staff scheduling and supply availability.',
      'Identified purchasing needs and coordinated with suppliers regarding product availability and delivery arrangements.',
      'Monitored villa supplies, inventory levels, and purchasing records to support operational continuity.',
      'Recorded operational expenses, organized invoices, and maintained administrative and financial documentation.',
    ],
  },
  {
    company: 'PT Bali Hai Brewery Indonesia',
    position: 'Administrative Staff | Warehouse & Inventory Administration',
    period: 'Jan 2025 - Apr 2026',
    industry: 'Manufacturing',
    type: 'Employment',
    summary:
      'Handled warehouse administration and inventory transactions using Orlansoft, supporting receiving processes, stock reconciliation, inventory monitoring, and operational reporting.',
    responsibilities: [
      'Processed receiving transactions for empty bottles and packaging materials using the Orlansoft system.',
      'Recorded and verified receiving information to maintain accurate warehouse transaction records.',
      'Monitored daily inventory movements and updated stock records in the system.',
      'Conducted stock reconciliation with warehouse personnel and identified discrepancies between physical inventory and system records.',
      'Coordinated discrepancy follow-ups with relevant departments to maintain inventory accuracy.',
      'Prepared daily inventory reports, updated management dashboards, and handled shipment documentation and stock location transfers.',
    ],
  },
  {
    company: 'Etu Coffee Bali',
    position: 'Administrative Assistant to Director',
    period: 'Apr 2023 - Jan 2025',
    industry: 'Food & Beverage',
    type: 'Employment',
    summary:
      'Provided administrative and operational support to management, overseeing business partnership coordination, sales administration, employee scheduling, recruitment support, and purchasing activities.',
    responsibilities: [
      'Coordinated communication and business partnership opportunities with 90+ clients and potential business partners.',
      'Managed online sales and merchant platforms, including Accurate POS, Grab Merchant, and Shopee Partner.',
      'Coordinated daily café operations with bar and kitchen teams to support operational requirements.',
      'Prepared employee shift schedules, monitored attendance records, and supported workforce coordination.',
      'Assisted with recruitment processes, including candidate screening, interview scheduling, onboarding, and training coordination.',
      'Managed purchasing coordination, supplier communication, payment administration, and cash flow and expense records using spreadsheets.',
    ],
  },
  {
    company: 'PT PLN (Persero) UP3 Bali Selatan',
    position: 'Junior Technician Intern',
    period: 'Aug 2022 - Jan 2023',
    industry: 'Utilities',
    type: 'Internship',
    summary:
      'Supported electrical distribution maintenance, technical field activities, and customer complaint administration while gaining practical exposure to electrical infrastructure operations.',
    responsibilities: [
      'Assisted technicians in new electrical installations and distribution equipment maintenance activities.',
      'Participated in maintenance and replacement activities involving distribution substation cubicles.',
      'Processed and updated customer complaint records through the Integrated Complaints Application.',
      'Helped process and update data involving 200+ customers within one week.',
      'Supported electrical infrastructure activities related to the 2022 G20 Presidency in Nusa Dua, including UPS and SPKLU installation activities.',
    ],
  },
  {
    company: 'PT Adi Luhung Abadi',
    entity: 'ADILA Group Contractor',
    position: 'Marketing Administrator',
    period: 'Apr 2021 - Jul 2022',
    industry: 'Construction',
    type: 'Employment',
    summary:
      'Provided administrative support for marketing and business development activities, with a focus on tender documentation, business correspondence, and external partner coordination.',
    responsibilities: [
      'Prepared and organized administrative documentation for company tender submissions.',
      'Reviewed document completeness and administrative requirements through the LPSE platform.',
      'Prepared business correspondence and maintained organized documentation for business development activities.',
      'Coordinated with third-party partners regarding equipment support and business cooperation opportunities.',
    ],
  },
]
