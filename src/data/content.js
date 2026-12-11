// All site copy lives here — edit this file to update the portfolio.
export const profile = {
  name: 'Akhil Raj V',
  monogram: 'AR',
  title: 'Inventory Controller & Warehouse Operations Specialist',
  location: 'Calicut, Kerala, India',
  phone: '9745419338',
  email: 'akhilrajvelliyencherry@gmail.com',
  linkedin: 'https://linkedin.com/in/akhil-raj-v-665087221',
  cv: '/Akhil-Raj-V-CV.pdf',
  whatsapp: 'https://wa.me/919745419338?text=' + encodeURIComponent('Hi Akhil, I found your portfolio and would like to connect.'),
  portrait: '/images/portrait.jpg', // drop a photo here; a monogram shows until then
}

export const nav = [
  ['Home', '#home'], ['About', '#about'], ['Experience', '#experience'],
  ['Skills', '#skills'], ['Education', '#education'], ['Contact', '#contact'],
]

export const hero = {
  eyebrow: 'Inventory • Warehouse • Supply Chain',
  headline: ['Turning Inventory Data Into', 'Smarter Decisions.'],
  text: 'I’m Akhil Raj V, an Inventory Controller and Warehouse Operations Specialist with 4 years of experience in stock reconciliation, warehouse operations, ERP systems, and data-driven inventory reporting.',
}

// Facts taken straight from the CV (no invented metrics).
export const stats = [
  { value: 4, suffix: '', label: 'Years in inventory & warehouse work' },
  { value: 4, suffix: '', label: 'Roles across 3 organisations' },
  { value: 2, suffix: '', label: 'ERP systems: SAP MM & ERP Nest Frape' },
  { value: 3, suffix: '', label: 'Languages spoken' },
]

export const about = {
  heading: 'A little about what I do.',
  paragraphs: [
    'I keep stock honest. My work sits between the shelf and the system: verifying goods receipts, running cycle counts and audits, and reconciling physical stock against ERP records so the numbers management sees match what is actually on the floor.',
    'Alongside the operational side, I turn inventory data into reporting — MIS reports and Power BI dashboards covering loss, excess, nil-sale and ageing stock — and I’m deepening the strategy behind it with an MBA in Logistics & Supply Chain Management.',
  ],
  highlights: [
    { icon: 'ClipboardCheck', title: 'Inventory Control & Reconciliation', text: 'Physical vs system stock, cycle counts, audits.' },
    { icon: 'Database', title: 'ERP Systems & SAP MM', text: 'Goods receipt, goods issue, stock movements.' },
    { icon: 'BarChart3', title: 'Advanced Excel & Power BI', text: 'Pivot tables, lookups, dashboards, MIS.' },
    { icon: 'Warehouse', title: 'Warehouse Operations & Reporting', text: 'GRN, put-away, dispatch coordination.' },
  ],
}

export const experience = [
  { n: '01', company: 'Xylem Learning', role: 'Inventory Associate', dates: 'July 2025 – Present', current: true,
    summary: 'End-to-end warehouse inventory operations and reporting.',
    points: [
      'Manage inbound GRN verification, stock put-away, cycle counts, and outbound dispatch coordination.',
      'Reconcile physical stock with ERP Nest Frape records.',
      'Maintain stock movement, goods receipt, and goods issue transactions.',
      'Prepare MIS reports and Power BI dashboards.',
      'Generate inventory loss, excess, nil-sale, and ageing stock reports.',
      'Support inventory planning and replenishment.',
    ] },
  { n: '02', company: 'Nesto Hypermarket', role: 'Inventory Associate', dates: 'November 2024 – May 2025',
    summary: 'SAP MM transactions, stock counts and inventory dashboards.',
    points: [
      'Execute SAP MM transactions for goods receipt, stock monitoring, and material adjustments.',
      'Conduct stock counts and reconciliation.',
      'Prepare inventory reports and Power BI dashboards.',
      'Build Excel-based inventory tracking tools.',
    ] },
  { n: '03', company: 'Reliance Retail Limited', role: 'Store Inventory Executive', dates: 'November 2023 – October 2024',
    summary: 'Stock monitoring, audits and replenishment coordination.',
    points: [
      'Monitor stock levels and identify inventory discrepancies.',
      'Conduct cycle counts and stock audits.',
      'Coordinate stock replenishment and purchase order tracking.',
      'Prepare inventory summaries using Advanced Excel.',
    ] },
  { n: '04', company: 'Nesto Hypermarket', role: 'Receiver – Goods Inward', dates: 'December 2021 – August 2023',
    summary: 'Inbound receiving, GRN accuracy and material handling.',
    points: [
      'Verify incoming shipments against purchase orders.',
      'Maintain SAP receiving records and GRN entries.',
      'Support warehouse storage and material handling.',
      'Report damaged, expired, or short-shipped goods.',
    ] },
]

export const skills = [
  { icon: 'Boxes', title: 'Inventory & Warehouse Operations', items: [
    'Inventory Management & Control', 'Physical and System Stock Reconciliation', 'Stock Auditing & Cycle Counting',
    'GRN Processing', 'Warehouse Operations', 'Stock Planning & Replenishment', 'Supply Chain Coordination'] },
  { icon: 'Database', title: 'ERP Systems', items: [
    'SAP MM', 'ERP Nest Frape', 'Stock Movement Transactions', 'Goods Receipt and Goods Issue'] },
  { icon: 'LineChart', title: 'Data Analysis & Reporting', items: [
    'Microsoft Excel — Advanced', 'VLOOKUP and HLOOKUP', 'Pivot Tables', 'SUMIF and COUNTIF', 'INDEX-MATCH',
    'Conditional Formulas', 'MIS Reporting', 'Power BI Dashboards', 'Inventory Variance Analysis'] },
]

export const expertise = [
  { title: 'Inventory Accuracy', img: '/images/warehouse-aisle.jpg', alt: 'Tall pallet racking in a warehouse aisle',
    text: 'Physical versus system stock reconciliation, cycle counts, discrepancy investigation, and audit readiness.' },
  { title: 'Data-Driven Reporting', img: '/images/analytics-laptop.jpg', alt: 'Laptop showing an analytics dashboard',
    text: 'Inventory loss and excess analysis, nil-sale reports, ageing stock analysis, and management reporting using Excel and Power BI.' },
  { title: 'Warehouse & ERP Operations', img: '/images/logistics-aerial.jpg', alt: 'Aerial view of a distribution centre and loading bays',
    text: 'Goods receipt processing, stock movement transactions, warehouse coordination, and replenishment support.' },
]

export const education = [
  { degree: 'MBA — Logistics & Supply Chain Management', school: 'ISBM University', dates: 'July 2025 – Present', current: true },
  { degree: 'BBA — Logistics & Supply Chain Management', school: 'Bharathiar University', dates: 'June 2021 – August 2024' },
]

export const languages = [
  ['English', 'Fluent'], ['Malayalam', 'Fluent'], ['Hindi', 'Conversational'],
]

export const contact = {
  heading: 'Let’s Connect and Move Things Forward.',
  text: 'Interested in connecting about inventory management, warehouse operations, or supply chain opportunities? Feel free to get in touch.',
}
