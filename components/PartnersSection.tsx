'use client'

import type { CSSProperties } from 'react'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from 'framer-motion'

const PARTNERS = [
  { name: 'Bosch',  src: '/brands/BOSCH.png'  },
  { name: 'DeWalt', src: '/brands/DEWALT.png' },
  { name: 'Hilti',  src: '/brands/HILTI.png'  },
  { name: 'Husqvarna', src: '/brands/HUSQVARNA.png' },
  { name: 'Stihl',  src: '/brands/STIHL.png'  },
  { name: 'Knauf',  src: '/brands/KNAUF.png'  },
  { name: 'Rockwool', src: '/brands/rockwool.png' },
  { name: 'Ceresit', src: '/brands/ceresit.png' },
  { name: 'Würth',  src: '/brands/WURTH.png'  },
]

const marqueeStyle: CSSProperties & { '--marquee-gap': string } = {
  '--marquee-gap': 'clamp(2.5rem, 5vw, 4.5rem)',
  maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
  WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
}

function BrandTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex flex-none items-center gap-[var(--marquee-gap)]"
    >
      {PARTNERS.map((partner) => (
        <div
          key={`${ariaHidden ? 'clone' : 'base'}-${partner.name}`}
          className="group flex h-14 w-[132px] shrink-0 items-center justify-center md:w-[156px]"
          title={partner.name}
        >
          <div className="relative h-10 w-full opacity-55 transition-opacity duration-500 group-hover:opacity-100">
            <Image
              src={partner.src}
              alt={partner.name}
              fill
              className="object-contain grayscale brightness-0 invert transition-[filter] duration-500 group-hover:grayscale-0 group-hover:invert-0 group-hover:[filter:brightness(0)_saturate(100%)_invert(58%)_sepia(98%)_saturate(2448%)_hue-rotate(1deg)_brightness(103%)_contrast(103%)]"
              sizes="156px"
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function PartnersSection() {
  const shouldReduceMotion = useReducedMotion()
  const x = useMotionValue('0%')
  const controlsRef = useRef<AnimationPlaybackControls | null>(null)

  useEffect(() => {
    if (shouldReduceMotion) {
      x.set('0%')
      return
    }

    const controls = animate(x, ['0%', '-100%'], {
      ease: 'linear',
      duration: 24,
      repeat: Infinity,
      repeatType: 'loop',
    })

    controlsRef.current = controls

    return () => {
      controls.stop()
      controlsRef.current = null
    }
  }, [shouldReduceMotion, x])

  const handleMouseEnter = () => {
    if (controlsRef.current) {
      controlsRef.current.speed = 0.2
    }
  }

  const handleMouseLeave = () => {
    if (controlsRef.current) {
      controlsRef.current.speed = 1
      controlsRef.current.play()
    }
  }

  return (
    <section id="partnerzy" className="px-6 md:px-16 lg:px-24 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="py-10"
      >
        <p className="mb-8 text-center text-sm font-bold uppercase tracking-widest text-[#FF8C00]">
          Oficjalny dystrybutor marek
        </p>
        <div
          className="overflow-hidden"
          style={marqueeStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            style={{ x }}
            className="relative flex w-max pr-[var(--marquee-gap)]"
          >
            <BrandTrack />
            <div className="absolute left-full top-0">
              <BrandTrack ariaHidden />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
