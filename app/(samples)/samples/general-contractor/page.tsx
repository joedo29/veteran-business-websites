import Image from 'next/image'
import Link from 'next/link'
import s from './site.module.css'

const base = '/samples/general-contractor'

const projects = [
  { img: '/images/samples/photos/contractor-hero.jpg', title: 'Haymount kitchen', meta: 'Kitchen remodel · 7 weeks' },
  { img: '/images/samples/photos/contractor-5.jpg', title: 'Hope Mills two-story', meta: 'New construction · 6 months' },
  { img: '/images/samples/photos/contractor-3.jpg', title: 'Raeford addition', meta: 'Bedroom addition · 11 weeks' },
]

export default function GCHome() {
  return (
    <>
      <section className={`${s.pad} ${s.intro}`}>
        <h1>Kitchens, baths and additions, <em>built on schedule.</em></h1>
        <div className={s.introSide}>
          <p>Licensed general contractor in Cumberland County. One project manager from the first walk-through to the final punch list.</p>
          <Link href={`${base}/contact`} className={s.arrowLink}>Schedule a walk-through →</Link>
        </div>
      </section>
      <div className={s.strip}>
        <Image src="/images/samples/photos/contractor-hero.jpg" alt="" fill priority sizes="100vw" />
      </div>

      <div className={`${s.pad}`}>
        <div className={s.facts}>
          <div><b>1</b><span>project manager, start to finish</span></div>
          <div><b>Weekly</b><span>written progress updates</span></div>
          <div><b>Fixed</b><span>price proposals, no allowances games</span></div>
          <div><b>82nd</b><span>Airborne veteran-owned</span></div>
        </div>
      </div>

      <section className={`${s.pad}`}>
        <div className={s.sectionHead}>
          <h2>Selected projects</h2>
          <Link href={`${base}/projects`} className={s.arrowLink}>All projects →</Link>
        </div>
        <div className={s.grid3}>
          {projects.map((p) => (
            <Link key={p.title} href={`${base}/projects`} className={s.proj}>
              <div className={s.projImg}><Image src={p.img} alt="" fill sizes="(min-width: 760px) 33vw, 100vw" /></div>
              <h3>{p.title}</h3>
              <p>{p.meta}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className={s.quoteBand}>
        <div className={s.pad}>
          <p>“The plan gets written down, and everyone sees it. That is how we ran logistics in the 82nd, and it is how we run every remodel.”</p>
          <span>Dana Whitfield, owner</span>
        </div>
      </section>
    </>
  )
}
