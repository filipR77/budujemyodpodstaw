'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import type { Product } from '@/data/products'

interface ProductQuickViewProps {
  product: Product | null
  onClose: () => void
  onAddToCart: (product: Product) => void
}

export default function ProductQuickView({
  product,
  onClose,
  onAddToCart,
}: ProductQuickViewProps) {
  useEffect(() => {
    if (!product) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleEscape)
    }
  }, [onClose, product])

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 md:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[90vh] w-full max-w-4xl overflow-hidden"
            style={{
              background: 'rgba(12,12,12,0.98)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 24px 80px rgba(0,0,0,0.55)',
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="grid max-h-[90vh] grid-cols-1 overflow-y-auto md:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-[280px] md:min-h-[560px]">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="flex flex-col p-6 md:p-8">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#FF8C00]/80">
                  {product.category}
                </p>
                <h3 className="mb-4 text-2xl font-black leading-tight text-[#E0E0E0] md:text-3xl">
                  {product.name}
                </h3>
                <p className="mb-8 text-sm leading-relaxed text-[#E0E0E0]/68 md:text-base">
                  {product.description}
                </p>

                <div className="mt-auto border-t border-white/10 pt-6">
                  <div className="mb-5 flex items-end gap-3">
                    <span className="text-3xl font-black leading-none text-[#FF8C00]">
                      {product.price.toLocaleString('pl-PL')} zł
                    </span>
                    {product.oldPrice ? (
                      <span className="text-sm text-[#E0E0E0]/35 line-through">
                        {product.oldPrice.toLocaleString('pl-PL')} zł
                      </span>
                    ) : null}
                  </div>

                  <button
                    onClick={() => onAddToCart(product)}
                    className="w-full rounded-none px-5 py-3 text-sm font-bold text-[#080808] transition-all duration-200 hover:brightness-110 active:scale-[0.99]"
                    style={{ background: '#FF8C00' }}
                  >
                    Dodaj do koszyka
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
