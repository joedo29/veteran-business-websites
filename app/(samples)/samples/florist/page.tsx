import Image from 'next/image'
import SampleForm from '@/components/samples/SampleForm'
import Shop from './Shop'
import s from './site.module.css'

export default function Florist() {
  return (
    <div className={s.site}>
      <header className={s.header}>
        <div className={s.headIn}>
          <a href="#top" className={s.logo}>Bloom <b>&amp;</b> Brass</a>
          <nav className={s.anchors} aria-label="Bloom & Brass">
            <a href="#shop">Shop</a>
            <a href="#weddings">Weddings</a>
            <a href="#homecoming">Homecoming</a>
            <a href="#delivery">Delivery</a>
            <a href="#order">Order</a>
          </nav>
        </div>
      </header>

      <section id="top" className={`${s.wrap} ${s.hero}`}>
        <div>
          <h1>Fresh flowers, <span>delivered today.</span></h1>
          <p>Bouquets, wedding flowers and sympathy arrangements from a small studio in downtown Columbus, Georgia.</p>
          <a href="#shop" className={s.btn}>Shop bouquets</a>
          <span className={s.cutoff}>Order by 1 pm for same-day delivery</span>
        </div>
        <div className={s.arch}><Image src="/images/samples/photos/florist-hero.jpg" alt="" fill priority sizes="(min-width: 900px) 40vw, 90vw" /></div>
      </section>

      <section id="shop" className={`${s.wrap} ${s.section}`}>
        <div className={s.secHead}><small>Made this morning</small><h2>The shop</h2></div>
        <div className={s.occasions} style={{ marginBottom: 24 }}>
          {['Birthday', 'Anniversary', 'Get well', 'Thank you', 'Sympathy', 'Just because', 'Homecoming'].map((o) => <span key={o}>{o}</span>)}
        </div>
        <Shop />
      </section>

      <section id="weddings" className={`${s.wrap} ${s.section}`}>
        <div className={s.wedding}>
          <div className={s.weddingImg}><Image src="/images/samples/photos/florist-2.jpg" alt="" fill sizes="(min-width: 900px) 50vw, 100vw" /></div>
          <div>
            <h2>Weddings &amp; events</h2>
            <p>Every wedding starts with a free design consultation in the studio, with real stems on the table.</p>
            <ul>
              <li>Bridal and bridesmaid bouquets</li>
              <li>Boutonnieres, including military dress uniforms</li>
              <li>Centerpieces and ceremony arches</li>
              <li>Setup and breakdown at your venue</li>
            </ul>
            <a href="#order" className={s.btn}>Book a consultation</a>
          </div>
        </div>
      </section>

      <section id="homecoming" className={s.section}>
        <div className={`${s.wrap} ${s.homecoming}`}>
          <div className={s.stripes} />
          <p>“I made my first homecoming bouquet for a friend whose husband was coming home from Afghanistan. We still make one for every redeployment ceremony at Fort Benning.”</p>
          <span>Nicole Park, owner · U.S. Army military police, 2007–2013</span>
        </div>
      </section>

      <section id="delivery" className={`${s.wrap} ${s.section}`}>
        <div className={s.secHead}><small>Delivery</small><h2>Where we deliver</h2></div>
        <div className={s.delivery}>
          <div><b>$10</b>Columbus and Phenix City</div>
          <div><b>Free</b>to Fort Benning and funeral homes</div>
          <div><b>1 pm</b>same-day cutoff, Mon–Sat</div>
        </div>
      </section>

      <section id="order" className={`${s.wrap} ${s.section}`}>
        <div className={s.orderWrap}>
          <div className={s.secHead} style={{ textAlign: 'left' }}>
            <small>Order</small>
            <h2>Send flowers</h2>
            <p style={{ color: '#8a6b72', marginTop: 12 }}>Tell us who they are for and we will call to confirm before we design. Studio hours Mon–Fri 9–6, Sat 9–3. 10% off for military families.</p>
          </div>
          <SampleForm
            className={s.form}
            submit="Place order"
            fields={[
              { name: 'name', label: 'Your name' },
              { name: 'phone', label: 'Your phone', type: 'tel' },
              { name: 'recipient', label: 'Recipient', wide: true },
              { name: 'address', label: 'Delivery address', wide: true },
              { name: 'date', label: 'Delivery date', type: 'date' },
              { name: 'budget', label: 'Budget', type: 'select', options: ['$45', '$65', '$85', '$100+'] },
              { name: 'card', label: 'Card message', type: 'textarea' },
            ]}
          />
        </div>
      </section>

      <footer className={s.footer}>
        <span className={s.logo}>Bloom &amp; Brass</span>
        <p>18 Broadway, Columbus, Georgia · <a href="tel:+17065550193">(706) 555-0193</a></p>
        <p>Veteran-owned · © {new Date().getFullYear()} · Sample site</p>
      </footer>
    </div>
  )
}
