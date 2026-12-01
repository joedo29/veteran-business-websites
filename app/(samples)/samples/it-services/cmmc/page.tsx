import type { Metadata } from 'next'
import s from '../site.module.css'
import Checker from './Checker'

export const metadata: Metadata = { title: 'CMMC Readiness' }

export default function Cmmc() {
  return (
    <>
      <section className={`${s.wrap} ${s.pageHead}`}>
        <p className={s.label}>{'// cmmc level 2'}</p>
        <h1>How ready are you?</h1>
        <p>Defense contracts that handle Controlled Unclassified Information now require CMMC. Check off what your company already does to see where you stand.</p>
      </section>
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: 24 }}>
        <Checker />
      </section>
    </>
  )
}
