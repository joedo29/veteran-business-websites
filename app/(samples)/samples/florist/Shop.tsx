'use client'

import Image from 'next/image'
import { useState } from 'react'
import s from './site.module.css'

const items = [
  { name: 'The Fort Benning', note: 'Red, white and blue homecoming bouquet', price: 65, img: '/images/samples/photos/florist-8.jpg', tall: true },
  { name: 'Market Bucket', note: 'Whatever is freshest this morning', price: 45, img: '/images/samples/photos/florist-hero.jpg' },
  { name: 'Peony Season', note: 'Blush peonies, wrapped', price: 85, img: '/images/samples/photos/florist-7.jpg' },
  { name: 'Garden Roses', note: 'Cream and lavender roses', price: 75, img: '/images/samples/photos/florist-2.jpg', tall: true },
  { name: 'Tulip Bundle', note: 'Twenty-five tulips, mixed', price: 55, img: '/images/samples/photos/florist-6.jpg' },
  { name: 'Sunny Vase', note: 'Lilies and alstroemeria in glass', price: 60, img: '/images/samples/photos/florist-9.jpg', tall: true },
  { name: 'Potted Hyacinth', note: 'Lasts for weeks indoors', price: 38, img: '/images/samples/photos/florist-3.jpg' },
  { name: 'Studio Pick', note: 'Designer’s choice in a vase', price: 95, img: '/images/samples/photos/florist-4.jpg' },
]

export default function Shop() {
  const [cart, setCart] = useState<Record<string, number>>({})
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = items.reduce((sum, i) => sum + (cart[i.name] ?? 0) * i.price, 0)

  return (
    <>
      <div className={s.masonry}>
        {items.map((i) => (
          <article key={i.name} className={s.product}>
            <div className={s.productImg} style={{ aspectRatio: i.tall ? '3 / 4' : '1 / 1' }}>
              <Image src={i.img} alt="" fill sizes="(min-width: 900px) 25vw, 50vw" />
            </div>
            <div className={s.productBody}>
              <h3>{i.name}</h3>
              <p>{i.note}</p>
              <div className={s.productRow}>
                <span>${i.price}</span>
                <button type="button" onClick={() => setCart((c) => ({ ...c, [i.name]: (c[i.name] ?? 0) + 1 }))}>
                  {cart[i.name] ? `Added · ${cart[i.name]}` : 'Add'}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {count > 0 && (
        <div className={s.cartBar} role="status">
          <span><b>{count}</b> {count === 1 ? 'bouquet' : 'bouquets'} · ${total}</span>
          <a href="#order">Checkout</a>
          <button type="button" onClick={() => setCart({})} aria-label="Clear order">×</button>
        </div>
      )}
    </>
  )
}
