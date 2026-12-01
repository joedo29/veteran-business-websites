import type { Metadata } from 'next'
import Image from 'next/image'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Services' }

const groups = [
  { k: 'managed_it', t: 'Managed IT', d: 'Everything your staff touches, handled.', items: ['Unlimited help desk', 'Laptop setup and replacement', 'Microsoft 365 administration', 'Patching every week', 'Nightly verified backups'] },
  { k: 'security', t: 'Cybersecurity', d: 'Layers that stop the common attacks.', items: ['Multi-factor login everywhere', 'Email filtering and link scanning', 'Endpoint detection and response', 'Quarterly phishing tests', 'Incident response plan'] },
  { k: 'compliance', t: 'Compliance', d: 'For defense contractors and their primes.', items: ['NIST SP 800-171 gap assessment', 'System Security Plan (SSP)', 'Plan of Action & Milestones', 'SPRS score support', 'CMMC Level 2 preparation'] },
  { k: 'networks', t: 'Office networks', d: 'New office, move or upgrade.', items: ['Business firewalls', 'Wi-Fi design', 'Structured cabling', 'Guest network separation'] },
  { k: 'vcio', t: 'IT planning', d: 'A roadmap and a budget.', items: ['Quarterly business review', '3-year hardware plan', 'Vendor management'] },
  { k: 'onsite', t: 'On-site support', d: 'Local techs in Huntsville and Madison.', items: ['Same-day on-site for plan clients', 'After-hours cutovers'] },
]

export default function Services() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageHead}`}>
        <p className={s.label}>{'// services'}</p>
        <h1>What&apos;s included</h1>
        <p>Every plan includes monitoring, help desk and security basics. Compliance work is added for contractors who need it.</p>
      </section>
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: 24 }}>
        <div className={s.grid}>
          {groups.map((g) => (
            <div key={g.k} className={s.panel}>
              <p className={s.label}>{g.k}</p>
              <h3>{g.t}</h3>
              <p>{g.d}</p>
              <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className={`${s.wrap} ${s.section}`}>
        <div className={s.splitImg}><Image src="/images/samples/photos/it-4.jpg" alt="" fill sizes="100vw" /></div>
      </section>
    </>
  )
}
