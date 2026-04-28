'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import ProductQuickView from '@/components/ProductQuickView'
import { useCart } from '@/context/CartContext'
import { Category, PRODUCTS_DATA, type Product } from '@/data/products'

type Filter = 'Wszystkie' | Category
const FILTERS: Filter[] = ['Wszystkie', 'Maszyny', 'Materiały', 'Narzędzia']

export default function ProductsGrid() {
  const { addItem } = useCart()
  const [activeFilter, setActiveFilter] = useState<Filter>('Wszystkie')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // Listen for category filter events from CategoriesSection
  useEffect(() => {
    const handler = (e: Event) => {
      const cat = (e as CustomEvent<string>).detail as Filter
      if (FILTERS.includes(cat)) setActiveFilter(cat)
    }
    window.addEventListener('filterCategory', handler)
    return () => window.removeEventListener('filterCategory', handler)
  }, [])

  const filtered = activeFilter === 'Wszystkie'
    ? PRODUCTS_DATA
    : PRODUCTS_DATA.filter((p) => p.category === activeFilter)

  return (
    <section id="produkty" className="px-6 md:px-16 lg:px-24 py-20">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-[#FF8C00] mb-2">Nasz asortyment</p>
        <h2 className="text-3xl md:text-4xl font-black text-[#E0E0E0]">Wszystkie produkty</h2>
      </motion.div>

      {/* Filter chips */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-wrap gap-2 mb-10"
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className="px-4 py-2 rounded-none text-sm font-semibold transition-all duration-200 active:scale-95"
            style={{
              willChange: 'transform',
              background: activeFilter === f ? '#FF8C00' : 'rgba(255,255,255,0.05)',
              color: activeFilter === f ? '#080808' : 'rgba(224,224,224,0.65)',
              border: activeFilter === f ? '1px solid #FF8C00' : '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {f}
          </button>
        ))}
      </motion.div>

      {/* Product grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              style={{ willChange: 'transform', contain: 'paint' }}
              className="overflow-hidden group cursor-pointer"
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
                {/* Product image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ willChange: 'transform' }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  {product.oldPrice && (
                    <span className="absolute top-3 left-3 px-2 py-1 rounded-md text-[10px] font-black text-white bg-[#B7410E]">
                      PROMO
                    </span>
                  )}
                </div>

                {/* Card body */}
                <div className="flex flex-col flex-1 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF8C00]/70 mb-1.5">
                    {product.category}
                  </p>
                  <h3 className="text-sm font-bold text-[#E0E0E0] mb-2 leading-snug line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#E0E0E0]/40 leading-relaxed mb-4 flex-1 line-clamp-3">
                    {product.description}
                  </p>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between gap-3 mt-auto">
                    <div className="min-w-0">
                      <div className="text-lg font-black text-[#FF8C00] leading-none">
                        {product.price.toLocaleString('pl-PL')} zł
                      </div>
                      {product.oldPrice && (
                        <div className="text-[11px] text-[#E0E0E0]/30 line-through mt-0.5">
                          {product.oldPrice.toLocaleString('pl-PL')} zł
                        </div>
                      )}
                    </div>
                    <button
                      onClick={(event) => {
                        event.stopPropagation()
                        addItem(product)
                      }}
                      className="shrink-0 px-3 py-2 rounded-none text-xs font-bold text-[#FF8C00] transition-all duration-200 hover:bg-[#FF8C00] hover:text-[#080808] active:scale-95"
                      style={{ border: '1px solid #FF8C00', willChange: 'transform' }}
                    >
                      + Koszyk
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addItem}
      />
    </section>
  )
}
