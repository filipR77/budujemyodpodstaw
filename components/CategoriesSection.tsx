'use client'

import { motion } from 'framer-motion'

interface CategoryCard {
  name: string
  description: string
  count: number
  icon: string
  colSpan?: string
  rowSpan?: string
}

const CATEGORIES: CategoryCard[] = [
  {
    name: 'Maszyny',
    description: 'Betoniarka, zagęszczarki, pompy do betonu, wiertnice — ciężki sprzęt dla dużych projektów.',
    count: 8,
    icon: '⚙️',
    colSpan: 'lg:col-span-2',
  },
  {
    name: 'Materiały',
    description: 'Cement, cegły, izolacje, zbrojenie — wszystko od fundamentu po dach.',
    count: 9,
    icon: '🧱',
  },
  {
    name: 'Narzędzia',
    description: 'Wiertarki, szlifierki, poziomice laserowe i klucze od wiodących marek.',
    count: 8,
    icon: '🔧',
  },
]

export default function CategoriesSection() {
  const scrollToProducts = (category: string) => {
    document.getElementById('produkty')?.scrollIntoView({ behavior: 'smooth' })
    // Custom event for ProductsGrid to pick up and filter
    window.dispatchEvent(new CustomEvent('filterCategory', { detail: category }))
  }

  return (
    <section className="px-6 md:px-16 lg:px-24 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-[#FF8C00] mb-2">Asortyment</p>
        <h2 className="text-3xl md:text-4xl font-black text-[#E0E0E0]">Trzy kategorie.<br />Jeden sklep.</h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
        {CATEGORIES.map((cat, i) => (
          <motion.button
            key={cat.name}
            onClick={() => scrollToProducts(cat.name)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            style={{ willChange: 'transform', contain: 'paint' }}
            className={`text-left rounded-2xl p-7 group relative overflow-hidden transition-all duration-200 ${cat.colSpan ?? ''}`}
          >
            {/* Background layer */}
            <div
              className="absolute inset-0 rounded-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100"
              style={{ background: 'rgba(255,140,0,0.04)' }}
            />
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: 'rgba(12,12,12,0.9)',
                border: '1px solid rgba(255,255,255,0.07)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
              }}
            />
            {/* Subtle glow top-right */}
            <div
              className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: 'radial-gradient(circle, rgba(183,65,14,0.25) 0%, transparent 70%)',
                filter: 'blur(40px)',
              }}
            />

            <div className="relative z-10">
              <div className="text-4xl mb-4">{cat.icon}</div>
              <div className="flex items-baseline gap-3 mb-2">
                <h3 className="text-xl font-black text-[#E0E0E0] group-hover:text-[#FF8C00] transition-colors duration-200">
                  {cat.name}
                </h3>
                <span className="text-xs font-bold text-[#FF8C00]/60 tabular-nums">{cat.count} prod.</span>
              </div>
              <p className="text-sm text-[#E0E0E0]/50 leading-relaxed">{cat.description}</p>
              <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-[#FF8C00] uppercase tracking-wider">
                Przeglądaj
                <span className="transition-transform duration-200 group-hover:translate-x-1.5">→</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
