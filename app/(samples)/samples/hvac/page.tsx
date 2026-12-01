import Image from 'next/image'
import Link from 'next/link'
import s from './site.module.css'

const base = '/samples/hvac'

const icon = {
  heatpump: <svg viewBox="0 0 48 48" fill="none"><rect x="4" y="10" width="40" height="28" rx="8" fill="#E6F1FC" /><circle cx="18" cy="24" r="8" stroke="#1D4E89" strokeWidth="3" /><path d="M18 16v16M10 24h16" stroke="#1D4E89" strokeWidth="3" /><path d="M32 18h6M32 24h6M32 30h6" stroke="#E8553E" strokeWidth="3" strokeLinecap="round" /></svg>,
  furnace: <svg viewBox="0 0 48 48" fill="none"><rect x="10" y="4" width="28" height="40" rx="6" fill="#FDECE8" /><path d="M24 34c-5 0-7-4-5-8 1-2 3-3 3-6 3 2 6 5 6 9 0 3-2 5-4 5z" fill="#E8553E" /></svg>,
  ac: <svg viewBox="0 0 48 48" fill="none"><rect x="4" y="12" width="40" height="18" rx="6" fill="#E6F1FC" stroke="#1D4E89" strokeWidth="3" /><path d="M14 36c2 2 2 4 0 6M24 36c2 2 2 4 0 6M34 36c2 2 2 4 0 6" stroke="#3B82C4" strokeWidth="3" strokeLinecap="round" /></svg>,
  plan: <svg viewBox="0 0 48 48" fill="none"><rect x="8" y="6" width="32" height="38" rx="6" fill="#E6F1FC" /><path d="M16 20l5 5 11-11" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M16 32h16" stroke="#1D4E89" strokeWidth="3" strokeLinecap="round" /></svg>,
}

export default function HvacHome() {
  return (
    <>
      <section className={`${s.wrap} ${s.hero}`}>
        <div>
          <h1><span>Heat</span> in January.<br /><b>Cool air</b> in August.</h1>
          <p>Furnace and heat pump installs, AC repair and maintenance plans for Pierce County homes. Upfront flat-rate prices before any work starts.</p>
          <div className={s.choose}>
            <Link href={`${base}/book`}><i>🔥</i><span>No heat?<small>Book a furnace or heat pump visit</small></span></Link>
            <Link href={`${base}/book`}><i>❄️</i><span>No cooling?<small>Book an AC repair visit</small></span></Link>
          </div>
        </div>
        <div className={s.blob}>
          <Image src="/images/samples/photos/hvac-hero.jpg" alt="" fill priority sizes="(min-width: 900px) 45vw, 90vw" />
        </div>
      </section>

      <div className={s.wrap}>
        <p className={s.noon}><span>⏰ Call before <b>noon</b>, get a tech <b>today</b>.</span><span>Mon–Sat, Tacoma to Gig Harbor.</span></p>
      </div>

      <section className={`${s.wrap} ${s.section}`}>
        <h2 className={s.h2}>What we fix and install</h2>
        <div className={s.cards}>
          <div className={s.card}>{icon.heatpump}<h3>Heat pumps</h3><p>Ducted and ductless, sized to your home, with help on utility rebate paperwork.</p></div>
          <div className={s.card}>{icon.furnace}<h3>Furnaces</h3><p>Gas and electric furnace repair and replacement.</p></div>
          <div className={s.card}>{icon.ac}<h3>Air conditioning</h3><p>Diagnostics, refrigerant leaks, capacitors and compressors.</p></div>
          <div className={s.card}>{icon.plan}<h3>Tune-ups</h3><p>A 21-point check that catches small problems before they turn into a no-heat night.</p></div>
        </div>
      </section>

      <section className={s.wrap}>
        <div className={s.club}>
          <div>
            <h2>Northstar Club</h2>
            <p>Two tune-ups a year, priority scheduling, no overtime fees and 15% off repairs.</p>
            <p style={{ marginTop: 18 }}><Link href={`${base}/pricing`} className={`${s.pill} ${s.pillWhite}`}>Compare plans</Link></p>
          </div>
          <div><strong>$16</strong><p>per month, cancel anytime</p></div>
        </div>
      </section>

      <section className={`${s.wrap} ${s.section}`}>
        <h2 className={s.h2}>Where we work</h2>
        <div className={s.chips}>
          {['Tacoma', 'Lakewood', 'University Place', 'Puyallup', 'Gig Harbor', 'Fife', 'Federal Way', 'JBLM'].map((c) => <span key={c}>{c}</span>)}
        </div>
        <p style={{ marginTop: 22, color: '#5a6b80' }}>Owner Kevin Tran kept hangars and flight-line buildings at temperature as a U.S. Air Force HVAC/R tech at Joint Base Lewis-McChord. Service members and veterans get 10% off repairs.</p>
      </section>
    </>
  )
}
