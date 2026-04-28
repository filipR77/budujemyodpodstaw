'use client'

import Lenis from '@studio-freight/lenis'
import { useEffect } from 'react'

const ENABLE_LENIS = true

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!ENABLE_LENIS) return

    const lenis = new Lenis({
      lerp: 0.18,
      touchMultiplier: 1.5,
      infinite: false,
    })

    let raf: number
    const onRaf = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(onRaf)
    }
    raf = requestAnimationFrame(onRaf)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
