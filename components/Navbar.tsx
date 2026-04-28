'use client'

import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS: { label: string; id: string; accent?: boolean }[] = [
  { label: 'Produkty', id: 'produkty' },
  { label: 'Promocje', id: 'promocje', accent: true },
  { label: 'Dlaczego my?', id: 'zaufaj-nam' },
  { label: 'Kontakt', id: 'kontakt' },
]

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  )
}

function CartBadge({ count }: { count: number }) {
  return (
    <motion.span
      key={count}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-none bg-[#FF8C00] text-[10px] font-black text-[#080808]"
    >
      {count}
    </motion.span>
  )
}

export default function Navbar() {
  const { cartCount, openDrawer } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  }

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12"
        style={{
          background: 'rgba(8,8,8,0.85)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logoo.png"
            alt="Budujemy od Podstaw"
            width={40}
            height={40}
            className="rounded-none"
            priority
          />
          <span className="font-black leading-tight tracking-tight text-[#E0E0E0]" style={{ fontSize: 'clamp(14px, 3.5vw, 18px)' }}>
            Budujemy{' '}
            <br className="md:hidden" />
            <span className="text-[#FF8C00]">od Podstaw</span>
          </span>
        </div>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, id, accent }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: accent ? '#FF8C00' : 'rgba(224,224,224,0.5)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.color = accent ? '#ffaa33' : '#E0E0E0'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.color = accent ? '#FF8C00' : 'rgba(224,224,224,0.5)'
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Right: cart + hamburger */}
        <div className="flex items-center gap-2">
          {/* Cart — desktop expandable */}
          <div className="hidden md:block relative h-10 w-[122px] shrink-0">
            <button
              onClick={openDrawer}
              className="group absolute right-0 top-0 flex items-center gap-0 overflow-hidden rounded-none px-4 py-2 text-sm font-semibold text-[#E0E0E0] transition-colors duration-200 hover:text-[#FF8C00]"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              aria-label="Koszyk"
            >
              <CartIcon />
              <span className="hidden max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-200 group-hover:ml-2 group-hover:max-w-20 group-hover:opacity-100 sm:inline-block">
                Koszyk
              </span>
              {cartCount > 0 && <CartBadge count={cartCount} />}
            </button>
          </div>

          {/* Cart — mobile icon */}
          <div className="relative md:hidden">
            <button
              onClick={openDrawer}
              className="flex items-center justify-center w-10 h-10 text-[#E0E0E0] hover:text-[#FF8C00] transition-colors duration-200 rounded-none"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              aria-label="Koszyk"
            >
              <CartIcon />
              {cartCount > 0 && <CartBadge count={cartCount} />}
            </button>
          </div>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden flex items-center justify-center w-10 h-10 text-[#E0E0E0] hover:text-[#FF8C00] transition-colors duration-200 rounded-none"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
            aria-label="Otwórz menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </motion.header>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex flex-col md:hidden"
            style={{ background: 'rgba(8,8,8,0.97)', backdropFilter: 'blur(24px)' }}
          >
            {/* Overlay header */}
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center gap-3">
                <Image src="/logoo.png" alt="Budujemy od Podstaw" width={32} height={32} className="rounded-none" />
                <span className="font-black text-base tracking-tight text-[#E0E0E0]">
                  Budujemy <span className="text-[#FF8C00]">od Podstaw</span>
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-10 h-10 text-[#E0E0E0] hover:text-[#FF8C00] transition-colors duration-200 rounded-none"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                aria-label="Zamknij menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex flex-col flex-1 justify-center px-8 gap-1">
              {NAV_LINKS.map(({ label, id, accent }, i) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 + 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => scrollTo(id)}
                  className="text-left py-5 text-4xl font-black uppercase tracking-tight transition-colors duration-200 hover:text-[#FF8C00]"
                  style={{
                    color: accent ? '#FF8C00' : '#E0E0E0',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  {label}
                </motion.button>
              ))}
            </nav>

            {/* Footer stripe */}
            <div className="px-8 pb-10 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-xs text-[#E0E0E0]/30 uppercase tracking-widest">
                Dostawa 24h &middot; Zwrot 30 dni &middot; Gwarancja jakości
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
