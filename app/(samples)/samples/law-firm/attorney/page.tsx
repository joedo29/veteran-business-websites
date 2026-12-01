import type { Metadata } from 'next'
import Image from 'next/image'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'The Attorney' }

export default function Attorney() {
  return (
    <div className={s.inner}>
      <p className={s.eyebrow}>The attorney</p>
      <div className={s.bio}>
        <div className={s.portrait}><div><Image src="/images/samples/photos/law-2.jpg" alt="" fill sizes="300px" /></div></div>
        <div>
          <h1 className={s.big}>James Okafor, Esq.</h1>
          <hr className={s.rule} />
          <p>James served eight years in the U.S. Marine Corps as a judge advocate. Much of that work was legal assistance: wills, powers of attorney and consumer problems for Marines and their families, often days before a deployment.</p>
          <p style={{ marginTop: 14 }}>He opened Harbor Point Law in Jacksonville in 2017 to give civilian families and small business owners the same direct, unhurried help.</p>
          <ul className={s.creds}>
            <li>Member, The Florida Bar</li>
            <li>U.S. Marine Corps judge advocate, 2008–2016</li>
            <li>J.D. with honors</li>
            <li>Evening appointments Monday through Thursday</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
