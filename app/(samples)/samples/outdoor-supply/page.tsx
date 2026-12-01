import Image from 'next/image'
import Link from 'next/link'
import s from './site.module.css'

const base = '/samples/outdoor-supply'

const depts = [
  { t: 'Fly fishing', img: '/images/samples/photos/outdoor-2.jpg', d: 'Rods, reels, waders, and a fly bin tied for the Gallatin, Madison and Yellowstone.' },
  { t: 'Camp & pack', img: '/images/samples/photos/outdoor-4.jpg', d: 'Tents, packs, bags and stoves for summer trips and shoulder season.' },
  { t: 'Float & rent', img: '/images/samples/photos/outdoor-3.jpg', d: 'Rafts, bear spray, packs and tents by the day or the week.' },
]

export default function OutdoorHome() {
  return (
    <div className={s.wrap}>
      <section className={s.hero}>
        <div>
          <h1>Gear for the river, the trail and the <span>backcountry.</span></h1>
          <p>Fly fishing, camping and hiking gear in downtown Bozeman. Fishing licenses, a fresh river report every Thursday, and staff who were on the water last weekend.</p>
          <Link href={`${base}/river-report`} className={s.btn}>Read the river report</Link>
        </div>
        <figure className={s.photo}>
          <div><Image src="/images/samples/photos/outdoor-hero.jpg" alt="" fill priority sizes="(min-width: 900px) 45vw, 90vw" /></div>
          <figcaption>Gallatin River, last Saturday</figcaption>
          <span className={s.stamp}>Vet<br />owned<br />since<br />2014</span>
        </figure>
      </section>

      <section className={s.report}>
        <h2>This week on the water</h2>
        <div className={s.reportRow}>
          <div><b>Gallatin</b><span>Fishing well · nymphs</span></div>
          <div><b>Madison</b><span>Good · caddis evenings</span></div>
          <div><b>Yellowstone</b><span>Fair · off-color</span></div>
          <div><b>Water temps</b><span>52–58°F mornings</span></div>
        </div>
      </section>

      <section className={s.depts}>
        {depts.map((d) => (
          <article key={d.t} className={s.dept}>
            <div className={s.deptImg}><Image src={d.img} alt="" fill sizes="(min-width: 800px) 33vw, 100vw" /></div>
            <div><h3>{d.t}</h3><p>{d.d}</p></div>
          </article>
        ))}
      </section>

      <section className={s.visit}>
        <div className={s.sign}>
          <h2>Shop hours</h2>
          <dl>
            <div><dt>Mon – Sat</dt><dd>8 am – 7 pm</dd></div>
            <div><dt>Sunday</dt><dd>9 am – 5 pm</dd></div>
            <div><dt>Jun – Aug</dt><dd>Open 6 am</dd></div>
          </dl>
        </div>
        <div className={s.clinic}>
          <h2>Veterans casting clinic</h2>
          <p>Free, first Saturday of every month, 9 am on the lawn behind the shop. Rods provided. Owner Cole Henderson found his way back after the Marines on Montana rivers, and this is how he pays it forward.</p>
          <p style={{ marginTop: 16 }}><Link href={`${base}/rentals`} className={`${s.btn} ${s.btnGreen}`}>Rent gear</Link></p>
        </div>
      </section>
    </div>
  )
}
