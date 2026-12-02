// Every site shown in the "Sites I've built" grid on the homepage, grouped by category for
// the filter. Real projects and the in-repo sample sites (app/(samples)) live side by side.
import { samples } from './samples'
import { site } from './site'

export const categories = ['Construction & Trades', 'Professional Services', 'Health Care', 'Retail & Food', 'Personal & Community'] as const
export type Category = (typeof categories)[number]

export type PortfolioItem = {
  name: string
  category: Category
  desc: string
  href: string
  domain: string
  image: string
  pages?: string[]
}

const host = new URL(site.url).host

const sectorToCategory: Record<(typeof samples)[number]['sector'], Category> = {
  Construction: 'Construction & Trades',
  'Professional Services': 'Professional Services',
  'Health Care': 'Health Care',
  Retail: 'Retail & Food',
}

const fromSamples: PortfolioItem[] = samples.map((s) => ({
  name: s.name,
  category: sectorToCategory[s.sector],
  desc: `${s.industry} · ${s.city}`,
  href: `/samples/${s.slug}`,
  domain: `${host}/samples/${s.slug}`,
  image: `/images/samples/${s.slug}.jpg`,
  pages: s.pages,
}))

const bySlug = (slug: string) => fromSamples.find((p) => p.href.endsWith(`/${slug}`))!

const corchos: PortfolioItem = {
  name: 'Corchos Hardwood Floors',
  category: 'Construction & Trades',
  desc: 'Hardwood flooring contractor · Auburn, WA. Moved from a paid site builder to a custom site with a photo portfolio and contact form.',
  href: 'https://www.corchoshardwoodfloors.com',
  domain: 'corchoshardwoodfloors.com',
  image: '/images/work/corchos.jpg',
}

const oliveValor: PortfolioItem = {
  name: 'Olive & Valor',
  category: 'Retail & Food',
  desc: 'Mediterranean restaurant · Colorado Springs, CO',
  href: 'https://restaurant-business-rho.vercel.app/',
  domain: 'restaurant-business-rho.vercel.app',
  image: '/images/work/olive-valor.jpg',
  pages: ['Home', 'Menu', 'Print menu'],
}

const personal: PortfolioItem[] = [
  {
    name: 'Soldier to Millionaire',
    category: 'Personal & Community',
    desc: 'My personal finance site for service members. Blog, newsletter and free calculators.',
    href: 'https://soldiertomillionaire.com',
    domain: 'soldiertomillionaire.com',
    image: '/images/work/stm.jpg',
  },
  {
    name: 'Do Quang Sang',
    category: 'Personal & Community',
    desc: 'Author site moved off Strikingly. 65 essays kept at their original links, plus quotes and poems.',
    href: 'https://doquangsang.vercel.app/',
    domain: 'doquangsang.vercel.app',
    image: '/images/work/doquangsang.jpg',
  },
  {
    name: 'Hẹn Hò',
    category: 'Personal & Community',
    desc: 'Bilingual Vietnamese and English community with member accounts and real-time messaging.',
    href: 'https://henho.co',
    domain: 'henho.co',
    image: '/images/work/henho.jpg',
  },
]

// Order for the "All" view: mixes categories so the first row shows range.
export const portfolio: PortfolioItem[] = [
  corchos,
  oliveValor,
  bySlug('law-firm'),
  bySlug('roofing'),
  bySlug('home-care'),
  bySlug('it-services'),
  personal[0],
  bySlug('general-contractor'),
  bySlug('florist'),
  bySlug('tax-accounting'),
  bySlug('physical-therapy'),
  bySlug('hvac'),
  bySlug('outdoor-supply'),
  personal[1],
  personal[2],
]
