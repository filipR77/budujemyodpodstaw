'use client'

import Image from 'next/image'
import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Produkty', id: 'produkty' },
  { label: 'Promocje', id: 'promocje' },
  { label: 'Dlaczego my?', id: 'zaufaj-nam' },
  { label: 'Kontakt', id: 'kontakt' },
]

const CONTACT_ITEMS = [
  { label: '+48 577 214 890', copy: '+48 577 214 890' },
  { label: 'biuro@budujemyodpodstaw.pl', copy: 'biuro@budujemyodpodstaw.pl' },
  { label: 'ul. Przemysłowa 18, Piaseczno', copy: null },
]

function CopyItem({ label, copy }: { label: string; copy: string | null }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = copy ? () => {
    navigator.clipboard.writeText(copy)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  } : undefined

  return (
    <button
      onClick={handleCopy}
      className="relative text-left text-sm text-[#E0E0E0]/50 transition-colors duration-200 hover:text-[#E0E0E0]"
      style={{ cursor: copy ? 'pointer' : 'default' }}
    >
      <span
        className="transition-all duration-200"
        style={{ opacity: copied ? 0 : 1 }}
      >
        {label}
      </span>
      <span
        className="absolute inset-0 flex items-center text-sm text-[#E0E0E0] transition-all duration-200"
        style={{ opacity: copied ? 1 : 0 }}
      >
        Skopiowano!
      </span>
    </button>
  )
}

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      className="mt-0 px-6 py-16 md:px-16 lg:px-24"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
        {/* Brand */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <Image src="/logoo.png" alt="Budujemy od Podstaw" width={36} height={36} />
            <span className="font-black text-lg tracking-tight text-[#E0E0E0]">
              Budujemy <span className="text-[#FF8C00]">od Podstaw</span>
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#E0E0E0]/40">
            Materiały budowlane i sprzęt dla profesjonalistów. Szybka dostawa, gwarancja jakości, wsparcie ekspertów.
          </p>
        </div>

        {/* Nawigacja */}
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#FF8C00]">Nawigacja</p>
          <ul className="space-y-3">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  className="text-sm text-[#E0E0E0]/50 transition-colors duration-200 hover:text-[#E0E0E0]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Kontakt */}
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#FF8C00]">Kontakt</p>
          <ul className="space-y-3">
            {CONTACT_ITEMS.map((item) => (
              <li key={item.label}>
                <CopyItem label={item.label} copy={item.copy} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="mt-8 flex flex-col items-center justify-between gap-2 py-4 sm:flex-row"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <p className="text-xs text-[#E0E0E0]/25">
          © {new Date().getFullYear()} Budujemy od Podstaw. Wszystkie prawa zastrzeżone.
        </p>
        <p className="text-xs text-[#E0E0E0]/20">
          Materiały budowlane · Sprzęt · Doradztwo techniczne
        </p>
      </div>
    </footer>
  )
}
