import Image from 'next/image'
import Link from 'next/link'
import s from './site.module.css'

const base = '/samples/tax-accounting'

export default function TaxHome() {
  return (
    <>
      <section className={`${s.wrap} ${s.lead}`}>
        <div>
          <h1>Taxes and books, handled by someone who <em>answers the phone.</em></h1>
          <p>Individual and small business returns, monthly bookkeeping and payroll for Hampton Roads. Military returns, PCS moves and multi-state filing are routine here.</p>
          <Link href={`${base}/contact`} className={s.btn}>Book a consultation</Link>
          <Link href={`${base}/services`} className={`${s.btn} ${s.btnLine}`}>See our fees</Link>
        </div>
        <figure className={s.mat}>
          <div className={s.matImg}><Image src="/images/samples/photos/tax-hero.jpg" alt="" fill priority sizes="(min-width: 860px) 40vw, 90vw" /></div>
          <figcaption>Granby Street office, Norfolk</figcaption>
        </figure>
      </section>

      <section className={`${s.wrap} ${s.section}`}>
        <div className={s.cols}>
          <div>
            <h2 className={s.h2}>How we help</h2>
            <ul className={s.ledger}>
              <li><span>Individual returns<small>W-2, rentals, investments</small></span><b>from $225</b></li>
              <li><span>Military returns<small>Multi-state, combat pay, PCS</small></span><b>from $225</b></li>
              <li><span>Small business returns<small>Schedule C, LLC, S-corp</small></span><b>from $650</b></li>
              <li><span>Monthly bookkeeping<small>Reconciled by the 10th</small></span><b>from $300/mo</b></li>
            </ul>
            <Link href={`${base}/services`} style={{ color: '#2E4A3F' }}>Full fee schedule →</Link>
          </div>
          <div className={s.deadline}>
            <small>Next federal deadline</small>
            <b>April 15, 2027</b>
            <p>Individual returns for tax year 2026. Book by March 1 for a guaranteed spot.</p>
          </div>
        </div>
      </section>

      <section className={`${s.wrap} ${s.section}`}>
        <div className={s.letter}>
          <p>Dear neighbor,</p>
          <p>I spent eight years as a Navy disbursing officer, handling pay and travel claims for a ship&apos;s crew. The lesson I took with me: people want a clear answer, quickly, from someone who knows their situation.</p>
          <p>That is how Ledger &amp; Oak works. You get one preparer, a flat fee agreed before we start, and answers in July as well as April.</p>
          <p className={s.sig}>Angela Brooks, EA</p>
          <p style={{ fontSize: 15, color: '#6c6656' }}>IRS Enrolled Agent · U.S. Navy, 2005–2013</p>
        </div>
      </section>
    </>
  )
}
