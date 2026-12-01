import Image from 'next/image'
import Link from 'next/link'
import s from './site.module.css'

const base = '/samples/home-care'

export default function HomeCareHome() {
  return (
    <>
      <section className={`${s.wrap} ${s.hero}`}>
        <div>
          <h1>Help at home, so your parents can stay there.</h1>
          <p>Companionship, meals, bathing help and rides to appointments from caregivers who come back week after week. Care plans start at 4 hours a week.</p>
          <a href="tel:+19315550186" className={s.btn}>Schedule a free care visit</a>
        </div>
        <div className={s.heroPics}>
          <div><Image src="/images/samples/photos/homecare-hero.jpg" alt="" fill priority sizes="(min-width: 900px) 28vw, 55vw" /></div>
          <div><Image src="/images/samples/photos/homecare-4.jpg" alt="" fill sizes="(min-width: 900px) 22vw, 45vw" /></div>
        </div>
      </section>

      <section className={s.wrap}>
        <div className={s.signs}>
          <h2>Is it time for some help?</h2>
          <ul>
            <li>The refrigerator has expired food, or meals are being skipped</li>
            <li>Bills or medications are being missed</li>
            <li>A recent fall, or a fear of falling in the shower</li>
            <li>You are the only family nearby and you are worn out</li>
            <li>Mom or Dad seems lonelier than they let on</li>
          </ul>
        </div>
      </section>

      <section className={`${s.wrap} ${s.section}`}>
        <div className={s.owner}>
          <div className={s.ownerImg}><Image src="/images/samples/photos/homecare-2.jpg" alt="" fill sizes="(min-width: 860px) 45vw, 100vw" /></div>
          <div>
            <h2>Started by a medic who became a caregiver.</h2>
            <p>Teresa Gaines served eight years as a U.S. Army combat medic. Years later she cared for her own father at home and could not find the steady, reliable help her family needed. Homefront is the agency she wished had existed.</p>
            <p style={{ marginTop: 18 }}><Link href={`${base}/paying-for-care`} className={`${s.btn} ${s.btnPeach}`}>How families pay for care</Link></p>
          </div>
        </div>
      </section>
    </>
  )
}
