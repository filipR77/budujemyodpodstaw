# Budujemy od Podstaw — Design Spec
_2026-04-28_

## Overview
Single-page e-commerce MVP for Polish construction supply company. Dark premium aesthetic, animated glass cards, smooth scroll, full cart logic.

## Stack
- Next.js 14+ App Router, TypeScript (no `any`)
- Tailwind CSS, Framer Motion (GPU only: transform/opacity), Lenis smooth scroll
- No Three.js, no canvas, no CPU-bound animations

## Design System
| Token | Value |
|---|---|
| Background | `#080808` |
| Text | `#E0E0E0` |
| CTA Accent | `#FF8C00` |
| Blob Accent | `#B7410E` |

## Page Structure
`Navbar → Hero → Promotions → Categories (Bento) → Products Grid → Trust Signals`

## Confirmed Visual Choices
- **Hero**: Left-aligned fullscreen, headline "Ty budujesz. My dostarczamy.", fadeInUp entry
- **Product cards**: Dark card (`bg-black/90, border-white/5`), outline CTA button
- **Categories**: Dedicated bento grid section (Maszyny / Materiały / Narzędzia) before product grid
- **Filter chips**: Animated chips above product grid (Wszystkie / Maszyny / Materiały / Narzędzia)

## Components
`Navbar, HeroSection, PromotionsSection, CategoriesSection, ProductsGrid, TrustSignals, SideDrawerCart, AddToCartToast, PremiumBackground`

## Cart Logic
`CartContext`: addItem, removeItem, updateQuantity, clearCart, cartCount, cartTotal, isDrawerOpen, isToastVisible, toastProduct

## Data
25 products across Maszyny / Materiały / Narzędzia with id, name, category, description, price, oldPrice, imageUrl (Unsplash)

## Quality
- 60 FPS — will-change:transform only on animated elements, contain:paint
- Logo from `/public/logo.png`
- All copy in Polish, benefit-oriented
- Mobile-first responsive
