'use client'

import { motion } from 'framer-motion'

export default function ContactCtaSection() {
  const scrollToContact = () => {
    document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="px-6 py-20 md:px-16 lg:px-24">
      <div className="mb-10">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#FF8C00]">
          Indywidualne zamówienia
        </p>
        <h2 className="text-3xl font-black leading-tight text-[#E0E0E0] md:text-4xl">
          Potrzebujesz czegoś innego?
        </h2>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-start justify-between gap-4 p-6 md:flex-row md:items-center md:p-8"
        style={{
          background: 'rgba(12,12,12,0.9)',
          border: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <p className="max-w-2xl text-base leading-relaxed text-[#E0E0E0]/58 md:text-lg">
          Skontaktuj się z nami! Przygotujemy wycenę, sprawdzimy dostępność i dobierzemy sprzęt lub materiały pod konkretną inwestycję.
        </p>

        <button
          onClick={scrollToContact}
          className="group shrink-0 rounded-none bg-[#FF8C00] px-8 py-4 text-sm font-black uppercase tracking-wide text-[#080808] transition-all duration-200 hover:bg-[#e07d00] active:scale-95"
          style={{ willChange: 'transform' }}
        >
          Przejdź do kontaktu
          <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
        </button>
      </motion.div>
    </section>
  )
}
