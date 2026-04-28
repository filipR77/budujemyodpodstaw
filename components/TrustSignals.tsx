'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const TRUST_ITEMS = [
  { icon: '/icons/1.png', title: 'Gwarancja jakości', desc: 'Produkty z certyfikatami CE i atestami technicznymi' },
  { icon: '/icons/2.png', title: 'Dostawa 24h', desc: 'Ekspresowa dostawa na plac budowy w całej Polsce' },
  { icon: '/icons/3.png', title: 'Zwrot 30 dni', desc: 'Bez pytań — zwrot lub wymiana w ciągu 30 dni' },
  { icon: '/icons/4.png', title: 'Wsparcie ekspertów', desc: 'Doradcy techniczni dostępni pn–pt, 7:00–18:00' },
]

export default function TrustSignals() {
  return (
    <section id="zaufaj-nam" className="px-6 md:px-16 lg:px-24 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-[#FF8C00] mb-2">Dlaczego my?</p>
        <h2 className="text-3xl md:text-4xl font-black text-[#E0E0E0] mb-10">Zaufaj Nam</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRUST_ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="group p-6 rounded-none"
              style={{
                willChange: 'transform',
                contain: 'paint',
                background: 'rgba(12,12,12,0.9)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <div className="relative mb-3 h-12 w-12 transition-transform duration-500 group-hover:scale-105">
                <Image
                  src={item.icon}
                  alt={item.title}
                  fill
                  className="object-contain"
                  sizes="48px"
                />
              </div>
              <h3 className="text-sm font-black text-[#E0E0E0] mb-1.5">{item.title}</h3>
              <p className="text-xs text-[#E0E0E0]/45 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

    </section>
  )
}
