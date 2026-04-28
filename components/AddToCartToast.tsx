'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '@/context/CartContext'

export default function AddToCartToast() {
  const { isToastVisible, toastProduct, closeToast, openDrawer } = useCart()

  const handleBuyNow = () => {
    closeToast()
    openDrawer()
  }

  return (
    <AnimatePresence>
      {isToastVisible && toastProduct && (
        <motion.div
          key="toast"
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ willChange: 'transform' }}
          className="fixed bottom-6 right-6 z-[60] w-full max-w-sm"
        >
          <div
            className="rounded-none overflow-hidden"
            style={{
              background: 'rgba(16,16,16,0.97)',
              border: '1px solid rgba(255,140,0,0.25)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,140,0,0.08)',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-2 px-4 pt-4 pb-0">
              <span className="flex items-center justify-center w-5 h-5 rounded-none bg-[#FF8C00] text-[#080808] text-xs font-black">✓</span>
              <span className="text-xs font-bold text-[#FF8C00] uppercase tracking-wider">Dodano do koszyka</span>
              <button
                onClick={closeToast}
                className="ml-auto text-[#E0E0E0]/30 hover:text-[#E0E0E0]/70 transition-colors duration-150 text-lg leading-none"
                aria-label="Zamknij"
              >
                ×
              </button>
            </div>

            {/* Product preview */}
            <div className="flex items-center gap-3 p-4">
              <div className="relative w-16 h-16 rounded-none overflow-hidden shrink-0">
                <Image
                  src={toastProduct.imageUrl}
                  alt={toastProduct.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-[#FF8C00]/70 uppercase tracking-widest mb-0.5">
                  {toastProduct.category}
                </p>
                <p className="text-sm font-bold text-[#E0E0E0] leading-snug line-clamp-2">
                  {toastProduct.name}
                </p>
                <p className="text-base font-black text-[#FF8C00] mt-1">
                  {toastProduct.price.toLocaleString('pl-PL')} zł
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 px-4 pb-4">
              <button
                onClick={closeToast}
                className="flex-1 py-2.5 rounded-none text-xs font-semibold text-[#E0E0E0]/70 hover:text-[#E0E0E0] transition-colors duration-150"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                Kontynuuj zakupy
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-2.5 rounded-none text-xs font-bold text-[#080808] bg-[#FF8C00] hover:bg-[#e07d00] transition-colors duration-150 active:scale-95"
                style={{ willChange: 'transform' }}
              >
                Kup teraz →
              </button>
            </div>

            {/* Progress bar */}
            <motion.div
              className="h-0.5 bg-[#FF8C00]"
              initial={{ scaleX: 1, originX: 0 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 4, ease: 'linear' }}
              style={{ willChange: 'transform' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
