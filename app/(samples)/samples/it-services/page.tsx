import Image from 'next/image'
import Link from 'next/link'
import s from './site.module.css'

const base = '/samples/it-services'

export default function ITHome() {
  return (
    <>
      <section className={`${s.wrap} ${s.hero}`}>
        <div>
          <span className={s.tag}>● veteran-owned · army signal corps</span>
          <h1>Your IT department, <span>without the full-time salary.</span></h1>
          <p>Managed IT, cybersecurity and CMMC readiness for small businesses and defense subcontractors in North Alabama.</p>
          <div className={s.actions}>
            <Link href={`${base}/contact`} className={s.btn}>Book a free assessment →</Link>
            <Link href={`${base}/cmmc`} className={`${s.btn} ${s.btnGhost}`}>Check CMMC readiness</Link>
          </div>
        </div>
        <div className={s.term} aria-hidden="true">
          <div className={s.termBar}><i /><i /><i /></div>
          <div className={s.termBody}>
            <span><b>$</b> sentinel status --client acme-machining</span>
            <span>endpoints ........ 24/24 <span className={s.ok}>protected</span></span>
            <span>mfa ............. 18/18 users <span className={s.ok}>enforced</span></span>
            <span>backups ......... last run 02:00 <span className={s.ok}>verified</span></span>
            <span>patches ......... 2 pending <span className={s.warn}>scheduled sat</span></span>
            <span>phishing test ... 94% pass <span className={s.ok}>↑ 11%</span></span>
            <span><b>$</b> _</span>
          </div>
        </div>
      </section>

      <div className={s.wrap}>
        <div className={s.stats}>
          <div><b>30 min</b><span>typical ticket pickup</span></div>
          <div><b>24/7</b><span>monitoring</span></div>
          <div><b>1 price</b><span>per user, per month</span></div>
          <div><b>800-171</b><span>NIST controls we work to</span></div>
        </div>
      </div>

      <section className={s.wrap}>
        <p className={s.label}>{'// what we run'}</p>
        <h2 className={s.h2}>Three things, done properly.</h2>
        <div className={s.grid}>
          <div className={s.panel}><p className={s.label}>01</p><h3>Managed IT</h3><p>Help desk, laptops, Microsoft 365, updates and backups.</p></div>
          <div className={s.panel}><p className={s.label}>02</p><h3>Cybersecurity</h3><p>MFA, email filtering, endpoint protection and phishing training.</p></div>
          <div className={s.panel}><p className={s.label}>03</p><h3>CMMC readiness</h3><p>Gap assessments and a written plan for Level 2.</p></div>
        </div>
      </section>

      <section className={`${s.wrap} ${s.section}`}>
        <div className={s.split}>
          <div className={s.splitImg}><Image src="/images/samples/photos/it-hero.jpg" alt="" fill sizes="(min-width: 900px) 50vw, 100vw" /></div>
          <div>
            <p className={s.label}>{'// founder'}</p>
            <h2 className={s.h2} style={{ marginBottom: 14 }}>Ten years on Army networks.</h2>
            <p style={{ color: '#8392a8' }}>Rob Castellano spent a decade in the U.S. Army Signal Corps keeping tactical and garrison networks running and secure. Sentinel brings the same habits to small offices: document everything, patch on schedule, and assume someone is trying to get in.</p>
          </div>
        </div>
      </section>
    </>
  )
}
