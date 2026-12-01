import type { Metadata } from 'next'
import Image from 'next/image'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'About' }

export default function About() {
  return (
    <>
      <section className={`${s.pad} ${s.title}`}>
        <small>04 / About</small>
        <h1>Dana Whitfield</h1>
      </section>
      <section className={`${s.pad} ${s.aboutGrid}`}>
        <div className={s.aboutImg}><Image src="/images/samples/photos/contractor-4.jpg" alt="" fill sizes="(min-width: 900px) 50vw, 100vw" /></div>
        <div>
          <h2>From airborne logistics to residential construction.</h2>
          <p>Dana served eight years in the U.S. Army with the 82nd Airborne Division, running logistics for a unit that moved on short notice. That job was about one thing: a written plan everyone could see.</p>
          <p>After leaving the Army in 2014 she worked as a site superintendent for a Raleigh builder, earned her North Carolina general contractor license, and opened Steadfast Builders in Fayetteville in 2018.</p>
          <ul className={s.values}>
            <li>Written schedule <span>before demo day</span></li>
            <li>One project manager <span>no hand-offs</span></li>
            <li>Friday updates <span>photos and next week&apos;s plan</span></li>
            <li>Military families <span>PCS-aware scheduling</span></li>
          </ul>
        </div>
      </section>
    </>
  )
}
