import Image from 'next/image'
import Link from 'next/link'
import s from './site.module.css'

const base = '/samples/physical-therapy'

const parts = [
  ['Neck & upper back', 'Desk posture, whiplash and tension headaches.'],
  ['Shoulder', 'Rotator cuff strains, impingement and rehab after shoulder surgery.'],
  ['Lower back', 'Disc pain, sciatica, and back pain from rucking or lifting.'],
  ['Hip', 'Hip flexor strains, bursitis and recovery after hip replacement.'],
  ['Knee', 'ACL reconstruction, runner’s knee and meniscus injuries.'],
  ['Ankle & foot', 'Sprains, Achilles tendinopathy and plantar fasciitis.'],
]

function Wave({ flip }: { flip?: boolean }) {
  return (
    <svg className={s.wave} viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true" style={flip ? { transform: 'scaleY(-1)' } : undefined}>
      <path d="M0 35 C 360 80 720 -10 1080 35 S 1440 40 1440 40 V70 H0Z" fill="#ECFDF8" />
    </svg>
  )
}

export default function PTHome() {
  return (
    <>
      <section className={s.hero}>
        <Image src="/images/samples/photos/pt-hero.jpg" alt="" fill priority sizes="100vw" />
        <div className={s.heroCard}>
          <p className={s.kicker}>Veteran-owned · Killeen, TX</p>
          <h1>Get back to the things that hurt to do.</h1>
          <p>One-on-one physical therapy for back pain, sports injuries and recovery after surgery. No referral needed in Texas. TRICARE accepted.</p>
          <div className={s.row}>
            <Link href={`${base}/new-patients#request`} className={s.btn}>Request an appointment</Link>
            <a href="tel:+12545550134" className={`${s.btn} ${s.btnSoft}`}>(254) 555-0134</a>
          </div>
        </div>
      </section>

      <Wave />
      <section className={s.mintSec}>
        <div className={`${s.wrap} ${s.facts}`}>
          <div className={s.fact}><b>45 min</b>every visit is one-on-one, start to finish</div>
          <div className={s.fact}><b>6:30 am</b>first appointment of the day, before PT or work</div>
          <div className={s.fact}><b>1 therapist</b>the same one every visit</div>
        </div>
      </section>

      <section id="treat" className={s.section}>
        <div className={`${s.wrap} ${s.where}`}>
          <div className={s.body} aria-hidden="true">
            <svg viewBox="0 0 200 400" fill="none">
              <circle cx="100" cy="40" r="26" fill="#cde9e3" />
              <path d="M60 80h80l14 120-20 4-10-80v100l12 160h-26l-10-140-10 140H64l12-160V124l-10 80-20-4z" fill="#cde9e3" />
              <circle cx="100" cy="88" r="9" fill="#F59E0B" /><circle cx="64" cy="96" r="9" fill="#F59E0B" /><circle cx="100" cy="170" r="9" fill="#F59E0B" />
              <circle cx="86" cy="210" r="9" fill="#F59E0B" /><circle cx="84" cy="290" r="9" fill="#F59E0B" /><circle cx="78" cy="378" r="9" fill="#F59E0B" />
            </svg>
          </div>
          <div>
            <p className={s.kicker}>What we treat</p>
            <h2 className={s.h2}>Where does it hurt?</h2>
            <div className={s.parts}>
              {parts.map(([t, d], i) => (
                <details key={t} open={i === 2}>
                  <summary>{t}</summary>
                  <p>{d}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="team" className={`${s.section} ${s.mintSec}`} style={{ paddingTop: 72 }}>
        <div className={`${s.wrap} ${s.team}`}>
          <div className={s.teamImg}><Image src="/images/samples/photos/pt-2.jpg" alt="" fill sizes="380px" /></div>
          <div>
            <p className={s.kicker}>Our therapist</p>
            <h2 className={s.h2}>Dr. Lauren Mitchell, PT, DPT</h2>
            <p>Lauren treated soldiers at Fort Hood for eight years as an Army physical therapist, getting them back to training after injuries. Forward Motion runs the same way: one therapist, one patient, and a plan with a finish line.</p>
            <div className={s.badges}><span>U.S. Army 2010–2018</span><span>Doctor of Physical Therapy</span><span>Dry needling certified</span></div>
          </div>
        </div>
      </section>
    </>
  )
}
