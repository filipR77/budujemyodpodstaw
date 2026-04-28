'use client'

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Product } from '@/data/products'

export interface CartItem extends Product {
  quantity: number
}

interface CartContextValue {
  cartItems: CartItem[]
  cartCount: number
  cartTotal: number
  addItem: (product: Product) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, qty: number) => void
  clearCart: () => void
  isDrawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  isToastVisible: boolean
  toastProduct: Product | null
  closeToast: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isToastVisible, setIsToastVisible] = useState(false)
  const [toastProduct, setToastProduct] = useState<Product | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const addItem = useCallback((product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setToastProduct(product)
    setIsToastVisible(true)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setIsToastVisible(false), 4000)
  }, [])

  const removeItem = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const updateQuantity = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.id !== id))
    } else {
      setCartItems((prev) => prev.map((i) => i.id === id ? { ...i, quantity: qty } : i))
    }
  }, [])

  const clearCart = useCallback(() => setCartItems([]), [])
  const openDrawer = useCallback(() => setIsDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), [])
  const closeToast = useCallback(() => setIsToastVisible(false), [])

  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current) }, [])

  return (
    <CartContext.Provider value={{
      cartItems, cartCount, cartTotal,
      addItem, removeItem, updateQuantity, clearCart,
      isDrawerOpen, openDrawer, closeDrawer,
      isToastVisible, toastProduct, closeToast,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
