import Image from 'next/image'
import Link from 'next/link'
import s from './site.module.css'

const base = '/samples/law-firm'

export default function LawHome() {
  return (
    <>
      <div className={s.heroImg}>
        <Image src="/images/samples/photos/law-hero.jpg" alt="" fill priority sizes="(min-width: 1000px) 75vw, 100vw" />
      </div>
      <div className={s.inner}>
        <p className={s.eyebrow}>Estate planning · Small business law</p>
        <h1 className={s.big}>Wills, trusts and business contracts in plain English.</h1>
        <hr className={s.rule} />
        <p className={s.lede}>A Jacksonville practice for families and business owners in Northeast Florida. Most matters are handled for a flat fee, quoted in writing at your first meeting.</p>
        <Link href={`${base}/consultation`} className={s.cta}>Request a consultation</Link>

        <div style={{ marginTop: 64 }}>
          <p className={s.eyebrow}>Practice areas</p>
          <div className={s.areas}>
            <Link href={`${base}/estate-planning`}>
              <span>I.</span>
              <h3>Estate planning</h3>
              <p>Wills, revocable living trusts, powers of attorney and guardianship designations.</p>
            </Link>
            <Link href={`${base}/business-law`}>
              <span>II.</span>
              <h3>Business law</h3>
              <p>LLC and corporation formation, operating agreements, contracts and partner buyouts.</p>
            </Link>
          </div>
        </div>

        <blockquote className={s.quote}>
          “As a Marine judge advocate I prepared wills for Marines the week before they deployed. Families deserve that same clarity without the deadline.”
          <cite>James Okafor, Esq. · U.S. Marine Corps, 2008–2016</cite>
        </blockquote>
      </div>
    </>
  )
}
