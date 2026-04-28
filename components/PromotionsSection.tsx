'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import ProductQuickView from '@/components/ProductQuickView'
import { PROMO_PRODUCTS, type Product } from '@/data/products'

export default function PromotionsSection() {
  const { addItem } = useCart()
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  return (
    <section id="promocje" className="px-4 md:px-16 lg:px-24 py-12 md:py-20">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-[#FF8C00] mb-2">Oferty specjalne</p>
        <h2 className="text-3xl md:text-4xl font-black text-[#E0E0E0]">Promocje tygodnia</h2>
      </motion.div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
        {PROMO_PRODUCTS.map((product, i) => {
          const discount = Math.round((1 - product.price / product.oldPrice!) * 100)
          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              style={{ willChange: 'transform', contain: 'paint' }}
              className="rounded-none overflow-hidden cursor-pointer group"
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProduct(product)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setSelectedProduct(product)
                }
              }}
            >
              <div
                className="h-full flex flex-col"
                style={{
                  background: 'rgba(12,12,12,0.9)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                  borderRadius: 0,
                }}
              >
                {/* Image */}
                <div className="relative h-28 md:h-44 overflow-hidden">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ willChange: 'transform' }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {/* Discount badge */}
                  <span className="absolute top-3 left-3 px-2 py-1 rounded-none text-xs font-black text-white bg-[#B7410E]">
                    -{discount}%
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 p-2.5 md:p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF8C00]/80 mb-1.5">
                    {product.category}
                  </p>
                  <h3 className="text-sm font-bold text-[#E0E0E0] mb-2 leading-snug line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#E0E0E0]/45 leading-relaxed mb-4 flex-1 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Price row */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-base md:text-xl font-black text-[#FF8C00]">
                        {product.price.toLocaleString('pl-PL')} zł
                      </span>
                      <span className="ml-2 text-xs text-[#E0E0E0]/35 line-through">
                        {product.oldPrice!.toLocaleString('pl-PL')} zł
                      </span>
                    </div>
                    <button
                      onClick={(event) => {
                        event.stopPropagation()
                        addItem(product)
                      }}
                      className="px-3 py-2 rounded-none text-xs font-bold text-[#FF8C00] transition-all duration-200 hover:bg-[#FF8C00] hover:text-[#080808] active:scale-95"
                      style={{ border: '1px solid #FF8C00', willChange: 'transform' }}
                    >
                      + Koszyk
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addItem}
      />
    </section>
  )
}
