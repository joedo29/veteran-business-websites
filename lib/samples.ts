// Fictional sample businesses used to show prospects what their site could look like.
// Industries follow the top sectors for veteran-owned employer businesses in the
// U.S. Census Bureau's 2022 Annual Business Survey (2021 data): Professional, Scientific
// and Technical Services; Construction; Health Care and Social Assistance; Retail Trade.
//
// Each sample is its own small site under app/(samples)/samples/<slug>/ with its own layout,
// navigation, pages and stylesheet. This file only holds what the gallery cards need.
// Phone numbers on the samples use the 555-01xx range reserved for fiction.

export type SampleCard = {
  slug: string
  name: string
  sector: 'Professional Services' | 'Construction' | 'Health Care' | 'Retail'
  industry: string
  city: string
  pages: string[]
}

export const sectors = [
  { name: 'Professional Services', firms: 52167 },
  { name: 'Construction', firms: 47307 },
  { name: 'Health Care', firms: 33663 },
  { name: 'Retail', firms: 26288 },
] as const

export const samples: SampleCard[] = [
  { slug: 'roofing', name: 'Ironclad Roofing Co.', sector: 'Construction', industry: 'Roofing contractor', city: 'San Antonio, TX', pages: ['Home', 'Services', 'Storm Damage', 'Free Estimate'] },
  { slug: 'general-contractor', name: 'Steadfast Builders', sector: 'Construction', industry: 'General contractor & remodeling', city: 'Fayetteville, NC', pages: ['Home', 'Projects', 'Process', 'About', 'Contact'] },
  { slug: 'hvac', name: 'Northstar Heating & Air', sector: 'Construction', industry: 'HVAC contractor', city: 'Tacoma, WA', pages: ['Home', 'Pricing', 'Book Service'] },
  { slug: 'tax-accounting', name: 'Ledger & Oak', sector: 'Professional Services', industry: 'Tax preparation & bookkeeping', city: 'Norfolk, VA', pages: ['Home', 'Services & Fees', 'Military Taxes', 'Contact'] },
  { slug: 'law-firm', name: 'Harbor Point Law', sector: 'Professional Services', industry: 'Estate planning & business law', city: 'Jacksonville, FL', pages: ['Home', 'Estate Planning', 'Business Law', 'Attorney', 'FAQ', 'Consultation'] },
  { slug: 'it-services', name: 'Sentinel IT', sector: 'Professional Services', industry: 'Managed IT & cybersecurity', city: 'Huntsville, AL', pages: ['Home', 'Services', 'CMMC', 'Pricing', 'Contact'] },
  { slug: 'physical-therapy', name: 'Forward Motion PT', sector: 'Health Care', industry: 'Physical therapy clinic', city: 'Killeen, TX', pages: ['Home', 'New Patients'] },
  { slug: 'home-care', name: 'Homefront Home Care', sector: 'Health Care', industry: 'In-home senior care', city: 'Clarksville, TN', pages: ['Home', 'Services', 'Paying for Care', 'Careers'] },
  { slug: 'outdoor-supply', name: 'Ridgeline Outdoor Supply', sector: 'Retail', industry: 'Outdoor & fly fishing shop', city: 'Bozeman, MT', pages: ['Home', 'River Report', 'Rentals'] },
  { slug: 'florist', name: 'Bloom & Brass', sector: 'Retail', industry: 'Florist', city: 'Columbus, GA', pages: ['One-page shop'] },
]

export const sampleHref = (slug: string, path = '') => `/samples/${slug}${path ? `/${path}` : ''}`
