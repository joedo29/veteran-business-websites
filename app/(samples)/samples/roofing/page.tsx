import Image from 'next/image'
import Link from 'next/link'
import s from './site.module.css'

const base = '/samples/roofing'

export default function RoofingHome() {
  return (
    <>
      <section className={s.hero}>
        <Image src="/images/samples/photos/roofing-hero.jpg" alt="" fill priority sizes="100vw" />
        <div className={s.wrap}>
          <span className={s.kicker}>★ Veteran-owned · U.S. Army</span>
          <h1>Roofs built to take a <em>Texas storm.</em></h1>
          <p>Roof replacement, storm repair and inspections across Bexar County. Written estimates within 48 hours, at no cost.</p>
          <div className={s.actions}>
            <Link href={`${base}/free-estimate`} className={s.btn}>Get a free estimate</Link>
            <a href="tel:+12105550141" className={`${s.btn} ${s.btnOutline}`}>Call (210) 555-0141</a>
          </div>
        </div>
      </section>

      <div className={s.wrap}>
        <div className={s.steps}>
          <div className={s.step}><b>01</b><h3>Inspect</h3><p>A crew lead walks every slope and sends you a photo report the same day.</p></div>
          <div className={s.step}><b>02</b><h3>Estimate</h3><p>Materials and labor listed line by line. No pressure, no expiring “today only” price.</p></div>
          <div className={s.step}><b>03</b><h3>Install</h3><p>Most homes are torn off and re-roofed in one to three days, with magnetic nail sweeps after.</p></div>
        </div>
      </div>

      <section className={s.section}>
        <div className={s.wrap}>
          <h2 className={s.h2}>What we <span>build</span></h2>
          <div className={s.serviceList}>
            <Link href={`${base}/services#replacement`}><h3>Roof replacement</h3><span>→</span></Link>
            <Link href={`${base}/storm-damage`}><h3>Storm &amp; hail repair</h3><span>→</span></Link>
            <Link href={`${base}/services#inspections`}><h3>Inspections</h3><span>→</span></Link>
            <Link href={`${base}/services#gutters`}><h3>Seamless gutters</h3><span>→</span></Link>
          </div>
        </div>
      </section>

      <section className={s.stormBand}>
        <div className={s.wrap}>
          <h2>Hail last night? Start here.</h2>
          <Link href={`${base}/storm-damage`} className={`${s.btn} ${s.btnDark}`}>Storm damage guide</Link>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionGray}`}>
        <div className={`${s.wrap} ${s.owner}`}>
          <div className={s.ownerPhoto}>
            <Image src="/images/samples/photos/roofing-2.jpg" alt="" fill sizes="(min-width: 900px) 50vw, 100vw" />
          </div>
          <div>
            <h2 className={s.h2}>Built by a <span>combat engineer</span></h2>
            <p>Marcus Reyes spent eight years in the U.S. Army building and repairing structures on deadlines that did not move. He started Ironclad in 2012 with the same standard.</p>
            <blockquote>“Show up when you said you would. Leave the site cleaner than you found it.”</blockquote>
            <p>Active duty, veterans and first responders get 10% off every job.</p>
          </div>
        </div>
      </section>
    </>
  )
}
