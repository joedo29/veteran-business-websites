import type { Metadata } from 'next'
import Link from 'next/link'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'Estate Planning' }

export default function Estate() {
  return (
    <div className={s.inner}>
      <p className={s.eyebrow}>Practice area I.</p>
      <h1 className={s.big}>Estate planning</h1>
      <hr className={s.rule} />
      <p className={s.lede}>A plan that says who cares for your children, who manages your money if you cannot, and who receives what you leave behind. Three flat-fee packages cover most families.</p>
      <div className={s.packages}>
        <div className={s.pkg}>
          <h3>Will package</h3>
          <b>$950</b>
          <ul><li>Last will and testament</li><li>Financial power of attorney</li><li>Health care surrogate</li><li>Living will</li></ul>
        </div>
        <div className={`${s.pkg} ${s.pkgFeatured}`}>
          <h3>Trust package</h3>
          <b>$2,400</b>
          <ul><li>Revocable living trust</li><li>Pour-over will</li><li>Deed transfer of your home</li><li>All will-package documents</li></ul>
        </div>
        <div className={s.pkg}>
          <h3>Deployment package</h3>
          <b>$650</b>
          <ul><li>Will and powers of attorney</li><li>Guardianship designation</li><li>Signed within 5 business days</li></ul>
        </div>
      </div>
      <p style={{ fontSize: 15, color: '#6a7183' }}>Fees are illustrative for a sample site.</p>
      <Link href="/samples/law-firm/consultation" className={s.cta}>Schedule a planning meeting</Link>
    </div>
  )
}
