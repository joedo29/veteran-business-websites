// Every site shown in the "Sites I've built" grid on the homepage, grouped by category for
// the filter. Real projects and the in-repo sample sites (app/(samples)) live side by side.
// The array order is the order of the "All" view.
import { site } from './site'

export const categories = ['Construction & Trades', 'Professional Services', 'Health Care', 'Retail & Food', 'Personal & Community'] as const
export type Category = (typeof categories)[number]

export type PortfolioItem = {
  name: string
  category: Category
  location?: string
  desc: string
  href: string
  domain: string
  image: string
}

const host = new URL(site.url).host
const sample = (slug: string) => ({ href: `/samples/${slug}`, domain: `${host}/samples/${slug}`, image: `/images/samples/${slug}.jpg` })

export const portfolio: PortfolioItem[] = [
  {
    name: 'Soldier to Millionaire',
    category: 'Personal & Community',
    desc: 'My personal finance site for service members, with a blog, newsletter and free military money calculators.',
    href: 'https://soldiertomillionaire.com',
    domain: 'soldiertomillionaire.com',
    image: '/images/work/stm.jpg',
  },
  {
    name: 'Olive & Valor',
    category: 'Retail & Food',
    location: 'Colorado Springs, CO',
    desc: 'A Mediterranean grill site with an online menu, a military discount program, catering info and a print-ready menu.',
    href: 'https://restaurant-business-rho.vercel.app/',
    domain: 'restaurant-business-rho.vercel.app',
    image: '/images/work/olive-valor.jpg',
  },
  {
    name: 'Hẹn Hò',
    category: 'Personal & Community',
    desc: 'A bilingual Vietnamese and English community for singles, with member accounts, profile photos and real-time messaging.',
    href: 'https://henho.co',
    domain: 'henho.co',
    image: '/images/work/henho.jpg',
  },
  {
    name: 'Corchos Hardwood Floors',
    category: 'Construction & Trades',
    location: 'Auburn, WA',
    desc: 'A flooring contractor moved from a paid site builder to a custom site with a photo portfolio and contact form.',
    href: 'https://www.corchoshardwoodfloors.com',
    domain: 'corchoshardwoodfloors.com',
    image: '/images/work/corchos.jpg',
  },
  {
    name: 'Harbor Point Law',
    category: 'Professional Services',
    location: 'Jacksonville, FL',
    desc: 'An estate planning and business law firm with flat-fee packages and a consultation request form.',
    ...sample('law-firm'),
  },
  {
    name: 'Ironclad Roofing Co.',
    category: 'Construction & Trades',
    location: 'San Antonio, TX',
    desc: 'A roofing contractor with a storm damage claim guide, a 24/7 storm line and a free estimate form.',
    ...sample('roofing'),
  },
  {
    name: 'Homefront Home Care',
    category: 'Health Care',
    location: 'Clarksville, TN',
    desc: 'An in-home senior care agency with a guide to paying for care, VA benefits included, and a caregiver job application.',
    ...sample('home-care'),
  },
  {
    name: 'Sentinel IT',
    category: 'Professional Services',
    location: 'Huntsville, AL',
    desc: 'A managed IT and cybersecurity firm with a CMMC readiness self-check and per-user pricing plans.',
    ...sample('it-services'),
  },
  {
    name: 'Steadfast Builders',
    category: 'Construction & Trades',
    location: 'Fayetteville, NC',
    desc: 'A remodeling contractor with a project portfolio, a step-by-step build process and a walk-through request form.',
    ...sample('general-contractor'),
  },
  {
    name: 'Bloom & Brass',
    category: 'Retail & Food',
    location: 'Columbus, GA',
    desc: 'A one-page florist shop where visitors add bouquets to an order and request same-day delivery.',
    ...sample('florist'),
  },
  {
    name: 'Ledger & Oak',
    category: 'Professional Services',
    location: 'Norfolk, VA',
    desc: 'A tax and bookkeeping office with a flat-fee schedule and plain answers to military tax questions.',
    ...sample('tax-accounting'),
  },
  {
    name: 'Forward Motion PT',
    category: 'Health Care',
    location: 'Killeen, TX',
    desc: 'A physical therapy clinic with a "where does it hurt" guide, insurance details and an appointment request.',
    ...sample('physical-therapy'),
  },
  {
    name: 'Northstar Heating & Air',
    category: 'Construction & Trades',
    location: 'Tacoma, WA',
    desc: 'An HVAC company with flat-rate pricing, a maintenance plan comparison and online booking by time slot.',
    ...sample('hvac'),
  },
  {
    name: 'Ridgeline Outdoor Supply',
    category: 'Retail & Food',
    location: 'Bozeman, MT',
    desc: 'A fly shop with a weekly river conditions report and gear rentals you can reserve online.',
    ...sample('outdoor-supply'),
  },
  {
    name: 'Do Quang Sang',
    category: 'Personal & Community',
    desc: 'An author site moved from Strikingly, with 65 essays kept at their original links plus quotes and poems.',
    href: 'https://doquangsang.vercel.app/',
    domain: 'doquangsang.vercel.app',
    image: '/images/work/doquangsang.jpg',
  },
]
