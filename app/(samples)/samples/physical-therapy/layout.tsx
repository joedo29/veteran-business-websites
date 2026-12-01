import type { Metadata } from 'next'
import Link from 'next/link'
import SampleBanner from '@/components/samples/SampleBanner'
import s from './site.module.css'

export const metadata: Metadata = { title: { default: 'Forward Motion Physical Therapy | Killeen, TX (sample site)', template: '%s | Forward Motion PT (sample site)' } }

const base = '/samples/physical-therapy'

export default function PTLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.site}>
      <SampleBanner name="Forward Motion Physical Therapy" />
      <header className={s.header}>
        <Link href={base} className={s.logo}>
          <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#0F766E" /><path d="M11 26c4-1 6-4 8-8s5-6 10-6" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" /><circle cx="29" cy="12" r="3" fill="#F59E0B" /></svg>
          <span>forward motion<small>physical therapy</small></span>
        </Link>
        <nav className={s.nav} aria-label="Forward Motion">
          <Link href={`${base}#treat`}>What we treat</Link>
          <Link href={`${base}#team`}>Our therapist</Link>
          <Link href={`${base}/new-patients`}>New patients</Link>
        </nav>
        <Link href={`${base}/new-patients#request`} className={s.cta}>Request appointment</Link>
      </header>
      <main>{children}</main>
      <footer className={s.footer}>
        <svg className={s.footWave} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 240 90 480 0 720 40 S 1200 80 1440 30 V80 H0Z" fill="#11302E" /></svg>
        <div className={s.footIn}>
          <p><b>Forward Motion Physical Therapy</b><br />2400 Trimmier Road, Killeen, TX<br /><a href="tel:+12545550134">(254) 555-0134</a></p>
          <p>Mon–Thu 6:30 am – 7 pm<br />Fri 6:30 am – 3 pm</p>
          <p>Veteran-owned · Dr. Lauren Mitchell, PT, DPT<br />U.S. Army, 2010–2018</p>
        </div>
        <p className={s.fine}>© {new Date().getFullYear()} Forward Motion PT · Sample site · Not medical advice</p>
      </footer>
    </div>
  )
}
