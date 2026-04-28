'use client'

import { motion } from 'framer-motion'

const CONTACT_DETAILS = [
  {
    label: 'Telefon',
    value: '+48 577 214 890',
    note: 'Poniedzialek - Piatek, 7:00-18:00',
  },
  {
    label: 'E-mail',
    value: 'biuro@budujemyodpodstaw.pl',
    note: 'Odpowiadamy zwykle w ciagu 1 godziny',
  },
  {
    label: 'Magazyn i odbior',
    value: 'ul. Przemyslowa 18, 05-500 Piaseczno',
    note: 'Odbior osobisty i szybkie zaladunki',
  },
]

export default function ContactSection() {
  return (
    <section id="kontakt" className="px-6 py-12 md:px-16 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-7"
      >
        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#FF8C00]">Kontakt</p>
        <h2 className="mb-3 text-3xl font-black text-[#E0E0E0] md:text-4xl">Porozmawiajmy o Twojej budowie</h2>
        <p className="max-w-2xl text-sm leading-relaxed text-[#E0E0E0]/58 md:text-base">
          Potrzebujesz szybkiej wyceny, konkretnego produktu albo doradztwa technicznego? Napisz lub zadzwon, a przygotujemy dla Ciebie najlepsze rozwiazanie.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1"
        >
          {CONTACT_DETAILS.map((item, index) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 flex flex-col justify-center"
              style={{
                willChange: 'transform',
                contain: 'paint',
                background: 'rgba(12,12,12,0.9)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#FF8C00]/80">
                {String(index + 1).padStart(2, '0')} {item.label}
              </p>
              <p className="mb-2 text-lg font-black leading-snug text-[#E0E0E0]">
                {item.value}
              </p>
              <p className="text-xs leading-relaxed text-[#E0E0E0]/45">
                {item.note}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="p-5 md:p-6"
          style={{
            background: 'rgba(12,12,12,0.9)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <div className="mb-4 flex items-center justify-between gap-4 pb-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#FF8C00]/80">
                Formularz kontaktowy
              </p>
              <h3 className="text-2xl font-black text-[#E0E0E0]">Napisz do nas</h3>
            </div>
            <div className="hidden text-right md:block">
              <p className="text-xs font-bold uppercase tracking-widest text-[#E0E0E0]/35">
                Dostepnosc
              </p>
              <p className="mt-1 text-sm font-semibold text-[#E0E0E0]/65">
                Dzisiaj 7:00-18:00
              </p>
            </div>
          </div>

          <form className="space-y-3">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <input
                type="text"
                placeholder="Imie i nazwisko"
                className="w-full rounded-none border border-white/8 bg-white/5 px-4 py-3 text-sm text-[#E0E0E0] outline-none transition-colors duration-200 placeholder:text-[#E0E0E0]/28 focus:border-[#FF8C00]"
              />
              <input
                type="tel"
                placeholder="Telefon"
                className="w-full rounded-none border border-white/8 bg-white/5 px-4 py-3 text-sm text-[#E0E0E0] outline-none transition-colors duration-200 placeholder:text-[#E0E0E0]/28 focus:border-[#FF8C00]"
              />
            </div>

            <input
              type="email"
              placeholder="Adres e-mail"
              className="w-full rounded-none border border-white/8 bg-white/5 px-4 py-3 text-sm text-[#E0E0E0] outline-none transition-colors duration-200 placeholder:text-[#E0E0E0]/28 focus:border-[#FF8C00]"
            />

            <textarea
              placeholder="Napisz, czego potrzebujesz"
              rows={4}
              className="w-full resize-none rounded-none border border-white/8 bg-white/5 px-4 py-3 text-sm leading-relaxed text-[#E0E0E0] outline-none transition-colors duration-200 placeholder:text-[#E0E0E0]/28 focus:border-[#FF8C00]"
            />

            <div className="flex flex-col items-start justify-between gap-3 pt-3 sm:flex-row sm:items-center">
              <p className="max-w-sm text-xs leading-relaxed text-[#E0E0E0]/38">
                Wysylajac formularz zgadzasz sie na kontakt zwrotny w sprawie wyceny, dostawy lub doboru materialow.
              </p>
              <button
                type="button"
                className="rounded-none bg-[#FF8C00] px-7 py-3 text-sm font-black uppercase tracking-wide text-[#080808] transition-all duration-200 hover:bg-[#e07d00] active:scale-95"
                style={{ willChange: 'transform' }}
              >
                Wyslij zapytanie
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
