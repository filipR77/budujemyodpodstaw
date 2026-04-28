'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
}

export default function HeroSection() {
  const scrollToPromo = () => {
    document.getElementById('promocje')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Hero — mobile: headline + CTA only; desktop: full layout */}
      <section className="relative min-h-[100svh] md:min-h-screen flex flex-col justify-center items-center text-center px-6 md:px-16 lg:px-24 pt-24 pb-16">
        <div className="max-w-4xl flex flex-col items-center">
          {/* Headline */}
          <motion.h1
            custom={0.1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.05] text-[#E0E0E0] mb-6"
          >
            Ty budujesz.{' '}
            <br />
            <span className="text-[#FF8C00]">My dostarczamy.</span>
          </motion.h1>

          {/* Subheadline — desktop only */}
          <motion.p
            custom={0.2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="hidden md:block text-lg md:text-xl text-[#E0E0E0]/60 max-w-xl leading-relaxed mb-10"
          >
            Solidność od fundamentów po dach — materiały i maszyny dla profesjonalistów.
            Dostawa na plac budowy w 24 godziny.
          </motion.p>

          {/* CTA row */}
          <motion.div
            custom={0.3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center justify-center gap-4 mt-2 md:mt-0"
          >
            <button
              onClick={scrollToPromo}
              className="group px-8 py-4 rounded-none font-black uppercase tracking-wide text-sm text-[#080808] bg-[#FF8C00] transition-all duration-200 hover:bg-[#e07d00] active:scale-95"
              style={{ willChange: 'transform' }}
            >
              Sprawdź ofertę
              <span className="inline-block ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
            </button>
          </motion.div>

          {/* Stats bar — desktop only */}
          <motion.div
            custom={0.45}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="hidden md:flex flex-wrap justify-center gap-8 mt-16 pt-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            {[
              { value: '25+', label: 'Produktów' },
              { value: '24h', label: 'Dostawa' },
              { value: '3', label: 'Kategorie' },
              { value: '100%', label: 'Jakość' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-black text-[#FF8C00]">{value}</div>
                <div className="text-xs font-medium text-[#E0E0E0]/40 uppercase tracking-wider mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mobile-only: secondary info below hero */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="md:hidden px-6 py-8"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <p className="text-sm text-[#E0E0E0]/60 leading-relaxed text-center mb-6">
          Solidność od fundamentów po dach — materiały i maszyny dla profesjonalistów.
          Dostawa na plac budowy w 24 godziny.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: '25+', label: 'Produktów' },
            { value: '24h', label: 'Dostawa' },
            { value: '3', label: 'Kategorie' },
            { value: '100%', label: 'Jakość' },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="text-center py-4"
              style={{ background: 'rgba(12,12,12,0.9)', border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="text-2xl font-black text-[#FF8C00]">{value}</div>
              <div className="text-xs font-medium text-[#E0E0E0]/40 uppercase tracking-wider mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </>
  )
}
