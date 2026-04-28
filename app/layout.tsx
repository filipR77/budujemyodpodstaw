import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'
import LenisProvider from '@/components/LenisProvider'
import { CartProvider } from '@/context/CartContext'
import SideDrawerCart from '@/components/SideDrawerCart'
import AddToCartToast from '@/components/AddToCartToast'
import ChatFab from '@/components/ChatFab'

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Budujemy od Podstaw — Materiały i Maszyny Budowlane',
  description: 'Profesjonalne materiały budowlane, maszyny i narzędzia. Dostawa na plac budowy w 24h. Bosch, Hilti, Stihl, Knauf, Würth.',
  keywords: ['materiały budowlane', 'maszyny budowlane', 'narzędzia', 'cement', 'betoniarka', 'sklep budowlany'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={inter.variable}>
      <body>
        <CartProvider>
          <LenisProvider>
            {children}
            <SideDrawerCart />
            <AddToCartToast />
            <ChatFab />
          </LenisProvider>
        </CartProvider>
      </body>
    </html>
  )
}
