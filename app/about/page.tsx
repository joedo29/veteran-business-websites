import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About Joe Do',
  description:
    'Joe Do came to the U.S. from Vietnam in 2008, built a career in software and data engineering, grew his net worth to $750,000 by 38, and enlisted in the U.S. Army in 2026.',
}

const timeline = [
  { year: '2008', title: 'Arrived from Vietnam', body: 'Age 20, no money, limited English. Worked three jobs while studying computer science.' },
  { year: 'Seattle', title: 'Software developer', body: 'Built websites and mobile apps for clients at Ratio. This is where I learned to ship production sites.' },
  { year: 'Bellevue', title: 'Data analyst', body: 'Learned to read patterns in numbers, which changed how I looked at my own money.' },
  { year: 'Age 30', title: 'Started saving and investing', body: 'Ten years of living paycheck to paycheck was enough. I read The Intelligent Investor and Naked Statistics and built a plan.' },
  { year: 'Age 35', title: 'First $100,000 net worth', body: 'Index funds, tax-advantaged accounts and a high savings rate, repeated every month.' },
  { year: '2022', title: 'Healthcare IT at Duke University', body: 'Worked as a data engineer on large-scale healthcare data in North Carolina.' },
  { year: 'Age 38', title: '$750,000 net worth', body: 'Documented publicly on Soldier to Millionaire, with the real numbers.' },
  { year: 'Jan 2026', title: 'Enlisted in the U.S. Army', body: 'Chose to serve. Since Basic Combat Training I have shared my financial system with 29+ soldiers.' },
]

const pillars = [
  { title: 'Wealth', body: 'A business that gets found online brings in customers. Customers build wealth.' },
  { title: 'Family', body: 'My wife Truc, our daughter Summer and my mom are the reason I work. Your family is probably yours.' },
  { title: 'Freedom', body: 'A movie on a Tuesday afternoon without saying "Dad has to work." Your website should run without needing you.' },
  { title: 'Helping others', body: 'Building tools and content that help other people reach the first three is what fulfills me most.' },
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1 className="display">From three jobs to building yours.</h1>
          <p className="lead">The short version: immigrant, software engineer, investor, husband, dad, and now a U.S. Army soldier.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="about-photo">
            <Image src="/images/joe-do.jpg" alt="Joe Do in U.S. Army uniform" width={1023} height={1537} priority sizes="(min-width: 860px) 380px, 90vw" />
          </div>
          <div className="prose">
            <p>
              I was born and raised in Vietnam and came to the United States in 2008. For the next ten years I worked three jobs and
              still lived paycheck to paycheck. At 30 I decided to do something different. I bought two books, <em>The Intelligent
              Investor</em> and <em>Naked Statistics</em>, listened to every podcast I could find on disciplined saving and long-term
              investing, and started following a simple system.
            </p>
            <p>
              At 35 I reached my first $100,000 in net worth. At 38 I reached $750,000. I write about exactly how on{' '}
              <a href={site.soldierToMillionaire} target="_blank" rel="noopener">Soldier to Millionaire</a>.
            </p>
            <p>
              My career has been in software and data. I built websites and mobile apps as a developer, worked as a data analyst in
              Bellevue, and worked with healthcare data at Duke University. In January 2026 I enlisted in the U.S. Army.
            </p>
            <h2>Why websites for veterans</h2>
            <p>
              The fastest way I know to build wealth is to own something that produces income, and for many veterans that is a
              business. Every one of those businesses needs to show up when a customer searches for it. I already build and host
              sites for my own projects, so I can do the same for veteran business owners at ${site.price} a month and take the
              website off their list for good.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-dark camo">
        <div className="container">
          <p className="eyebrow">Service record</p>
          <h2 className="section-title light">The timeline.</h2>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.title}>
                <span className="tl-year">{t.year}</span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow eyebrow-army">What drives me</p>
          <h2 className="section-title">Four things I work for.</h2>
          <div className="cards-2">
            {pillars.map((p, i) => (
              <article key={p.title} className="card">
                <p className="card-num">{String(i + 1).padStart(2, '0')}</p>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <h2 className="display">Let&apos;s get your business online.</h2>
          <p>${site.price} a month. Design, hosting and updates included.</p>
          <Link href="/contact" className="btn btn-gold">Request Your Website</Link>
        </div>
      </section>
    </>
  )
}
