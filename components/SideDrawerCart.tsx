'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '@/context/CartContext'

export default function SideDrawerCart() {
  const { cartItems, cartTotal, isDrawerOpen, closeDrawer, removeItem, updateQuantity } = useCart()

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-[70] bg-black/60"
            style={{ backdropFilter: 'blur(4px)' }}
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ willChange: 'transform' }}
            className="fixed top-0 right-0 bottom-0 z-[80] w-full max-w-md flex flex-col"
          >
            <div
              className="flex flex-col h-full"
              style={{
                background: 'rgba(10,10,10,0.98)',
                borderLeft: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-6 py-5"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div>
                  <h2 className="text-lg font-black text-[#E0E0E0]">Twój koszyk</h2>
                  <p className="text-xs text-[#E0E0E0]/40 mt-0.5">
                    {cartItems.length === 0 ? 'Brak produktów' : `${cartItems.reduce((s, i) => s + i.quantity, 0)} pozycji`}
                  </p>
                </div>
                <button
                  onClick={closeDrawer}
                  className="flex items-center justify-center w-9 h-9 rounded-none text-[#E0E0E0]/50 hover:text-[#E0E0E0] transition-colors duration-150"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                  aria-label="Zamknij koszyk"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                <AnimatePresence initial={false}>
                  {cartItems.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center h-48 text-center"
                    >
                      <div className="mb-4 text-[#E0E0E0]/30">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                      </div>
                      <p className="text-sm font-semibold text-[#E0E0E0]/50">Koszyk jest pusty</p>
                      <p className="text-xs text-[#E0E0E0]/30 mt-1">Dodaj produkty, aby kontynuować</p>
                    </motion.div>
                  ) : (
                    cartItems.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        style={{ willChange: 'transform' }}
                        className="flex gap-3 p-3 rounded-none"
                      >
                        <div
                          className="flex gap-3 w-full rounded-none p-3"
                          style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.05)',
                          }}
                        >
                          {/* Image */}
                          <div className="relative w-16 h-16 rounded-none overflow-hidden shrink-0">
                            <Image
                              src={item.imageUrl}
                              alt={item.name}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-bold text-[#FF8C00]/70 uppercase tracking-widest mb-0.5">
                              {item.category}
                            </p>
                            <p className="text-xs font-bold text-[#E0E0E0] line-clamp-2 leading-snug">
                              {item.name}
                            </p>
                            <p className="text-sm font-black text-[#FF8C00] mt-1">
                              {(item.price * item.quantity).toLocaleString('pl-PL')} zł
                            </p>
                          </div>

                          {/* Qty + Remove */}
                          <div className="flex flex-col items-end justify-between shrink-0">
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-[#E0E0E0]/25 hover:text-red-400 transition-colors duration-150 text-lg leading-none"
                              aria-label="Usuń"
                            >
                              ×
                            </button>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="flex items-center justify-center w-6 h-6 rounded-none text-[#E0E0E0]/60 hover:text-[#E0E0E0] transition-colors duration-150"
                                style={{ background: 'rgba(255,255,255,0.07)' }}
                              >
                                −
                              </button>
                              <span className="text-xs font-bold text-[#E0E0E0] w-5 text-center tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="flex items-center justify-center w-6 h-6 rounded-none text-[#E0E0E0]/60 hover:text-[#E0E0E0] transition-colors duration-150"
                                style={{ background: 'rgba(255,255,255,0.07)' }}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              {cartItems.length > 0 && (
                <div
                  className="px-6 py-5 space-y-4"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#E0E0E0]/60">Suma zamówienia</span>
                    <span className="text-2xl font-black text-[#E0E0E0]">
                      {cartTotal.toLocaleString('pl-PL')} <span className="text-[#FF8C00]">zł</span>
                    </span>
                  </div>
                  <p className="text-xs text-[#E0E0E0]/30">Koszt dostawy zostanie obliczony przy kasie</p>

                  <button
                    className="w-full py-4 rounded-none font-black text-sm text-[#080808] bg-[#FF8C00] hover:bg-[#e07d00] transition-colors duration-150 active:scale-[0.98] uppercase tracking-wide"
                    style={{ willChange: 'transform' }}
                  >
                    Przejdź do kasy →
                  </button>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
