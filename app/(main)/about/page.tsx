import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/lib/site'
import Timeline, { type TimelineItem } from '@/components/Timeline'
import RevealGrid from '@/components/RevealGrid'

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About Joe Do',
  description:
    'Joe Do came to the U.S. from Vietnam in 2008, built a career in software and data engineering, grew his net worth to $750,000 by 38, and enlisted in the U.S. Army in 2026.',
}

const timeline: TimelineItem[] = [
  { when: '2008', tag: 'Age 20 · Arrived in America', title: 'Arrived from Vietnam', body: 'No money and limited English. Worked three jobs while studying computer science.' },
  { when: 'Seattle', tag: 'Career', title: 'Software developer', body: 'Built websites and mobile apps for clients at Ratio. This is where I learned to ship production sites.' },
  { when: 'Bellevue', tag: 'Career', title: 'Data analyst', body: 'Learned to read patterns in numbers, which changed how I looked at my own money.' },
  { when: 'Age 30', tag: 'The turning point', title: 'Started saving and investing', body: 'Ten years of living paycheck to paycheck was enough. I read The Intelligent Investor and Naked Statistics and built a plan.' },
  { when: 'Age 35', tag: 'First milestone', title: 'Net worth', body: 'Index funds, tax-advantaged accounts and a high savings rate, repeated every month.', stat: 100000 },
  { when: '2022', tag: 'North Carolina', title: 'Healthcare IT at Duke University', body: 'Worked as a data engineer on large-scale healthcare data.' },
  { when: 'Age 38', tag: 'Documented publicly', title: 'Net worth', body: 'Shared on Soldier to Millionaire, with the real numbers.', stat: 750000 },
  { when: '2026', tag: 'January', title: 'Enlisted in the U.S. Army', body: 'Chose to serve. Since Basic Combat Training I have shared my financial system with 29+ soldiers.', highlight: true },
]

const pillars = [
  { title: 'Freedom through discipline', body: 'Discipline with money and with my health, so my family and my parents have freedom and options.' },
  { title: 'Fully present', body: 'Present with my wife and daughter now, while I am building it, so the time we have together counts.' },
  { title: 'Teach my daughter, then others', body: 'Show my daughter how to build freedom for herself, and then help others do the same. Soldier to Millionaire and Dogtag Sites are part of that.' },
  { title: 'A long, joyful life', body: 'Live long enough and joyfully enough to enjoy it all with them. Health is part of the plan.' },
]

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'About', item: `${site.url}/about` },
  ],
}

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
            <Image src="/images/joe-do-2.jpg" alt="Joe Do in U.S. Army uniform" width={1023} height={1537} priority sizes="(min-width: 860px) 380px, 90vw" />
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
          <h2 className="section-title light">How I got here.</h2>
          <p className="tl-intro">Eighteen years, from three jobs and no savings to software, investing and the Army.</p>
          <Timeline items={timeline} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow eyebrow-army">What drives me</p>
          <h2 className="section-title">Four things I work for.</h2>
          <blockquote className="creed">
            I&apos;m here to build freedom through discipline: for my health, my family, and my parents. I want to be fully
            present with my wife and daughter while I build it. I want to teach my daughter, and then others, how to build it for
            themselves. And I want to live long enough and joyfully enough to enjoy it with them.
          </blockquote>
          <RevealGrid cards={pillars} />
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <h2 className="display">Let&apos;s get your business online.</h2>
          <p>${site.price} a month. Design, hosting and updates included.</p>
          <Link href="/contact" className="btn btn-gold">Request Your Website</Link>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </>
  )
}
