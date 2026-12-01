import type { Metadata } from 'next'
import s from '../site.module.css'

export const metadata: Metadata = { title: 'River Report' }

const rivers = [
  ['Gallatin', '410 cfs', '54°F', 'Clear', 'Zebra midge, pat’s rubber legs, elk hair caddis', 4],
  ['Madison (Lower)', '1,250 cfs', '58°F', 'Clear', 'Caddis pupa, X-caddis evenings, crayfish', 4],
  ['Yellowstone', '3,900 cfs', '55°F', 'Off-color', 'Streamers, worm patterns, girdle bugs', 2],
  ['East Gallatin', '120 cfs', '56°F', 'Slightly stained', 'Scuds, sow bugs, small mayflies', 3],
  ['Hyalite Reservoir', '—', '51°F', 'Clear', 'Chironomids under an indicator', 3],
]

export default function RiverReport() {
  return (
    <div className={s.wrap}>
      <section className={s.pageHead}>
        <h1>River report</h1>
        <p>Flows, temps and what is working, written by shop staff who fished it this week. Sample data for a sample site.</p>
        <span className={s.updated}>Updated Thursday</span>
      </section>
      <div className={s.scroll}>
        <table className={s.rivers}>
          <thead><tr><th>Water</th><th>Flow</th><th>Temp</th><th>Clarity</th><th>Hot flies</th><th>Rating</th></tr></thead>
          <tbody>
            {rivers.map(([n, f, t, c, flies, r]) => (
              <tr key={n as string}>
                <td>{n}</td><td>{f}</td><td>{t}</td><td>{c}</td><td>{flies}</td>
                <td className={s.rating} aria-label={`${r} out of 5`}>{'●'.repeat(r as number)}{'○'.repeat(5 - (r as number))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className={s.license}>
        <div className={s.clinic}>
          <h2>Fishing licenses</h2>
          <p>Montana fishing licenses and the Aquatic Invasive Species prevention pass are sold at the counter. Bring a photo ID.</p>
        </div>
        <div className={s.clinic}>
          <h2>Hoot owl heads-up</h2>
          <p>In hot, low-water years some rivers close to fishing from 2 pm to midnight. We post closures here as soon as they are announced.</p>
        </div>
      </section>
    </div>
  )
}
