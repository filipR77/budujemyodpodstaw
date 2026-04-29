'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import { PRODUCTS_DATA } from '@/data/products'

type Message = {
  from: 'site' | 'client'
  text: string
}

const INITIAL_MESSAGE: Message = {
  from: 'site',
  text: 'Witamy w Budujemy od Podstaw!\nCzego potrzebujesz?',
}

export default function ChatFab() {
  const [isBubbleVisible, setIsBubbleVisible] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const { addItem } = useCart()

  useEffect(() => {
    const showTimer = window.setTimeout(() => setIsBubbleVisible(true), 250)
    const hideTimer = window.setTimeout(() => setIsBubbleVisible(false), 10250)
    return () => {
      window.clearTimeout(showTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  useEffect(() => {
    if (isOpen) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isOpen])

  function handleOpen() {
    setIsBubbleVisible(false)
    setIsOpen(true)
  }

  async function handleSend() {
    const trimmed = input.trim()
    if (!trimmed || isLoading) return
    setMessages(prev => [...prev, { from: 'client', text: trimmed }])
    setInput('')
    setIsLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, { from: 'site', text: data.reply }])

      if (Array.isArray(data.addToCart) && data.addToCart.length > 0) {
        for (const id of data.addToCart) {
          const product = PRODUCTS_DATA.find(p => p.id === id)
          if (product) addItem(product)
        }
      }
    } catch {
      setMessages(prev => [...prev, { from: 'site', text: 'Przepraszam, wystąpił błąd. Spróbuj ponownie.' }])
    } finally {
      setIsLoading(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSend()
  }

  return (
    <>
      {isOpen && (
        <div
          className="hidden md:block fixed inset-0 z-[39]"
          onClick={() => setIsOpen(false)}
        />
      )}
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 md:bottom-8 md:right-8">
      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{
              duration: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col overflow-hidden rounded-none shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            style={{
              transformOrigin: 'bottom right',
              width: 320,
              height: 420,
              background: '#0e0e0e',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ background: '#FF8C00' }}
            >
              <div>
                <p className="text-sm font-black text-white">Budujemy od Podstaw</p>
                <p className="text-[11px] text-white/75">Wsparcie klienta</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 hover:text-white transition-colors"
                aria-label="Zamknij czat"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 space-y-3"
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgba(255,140,0,0.4) transparent',
              }}
            >
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === 'client' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-[80%] rounded-none px-3 py-2 text-sm leading-snug whitespace-pre-line"
                    style={
                      msg.from === 'site'
                        ? { background: 'rgba(255,255,255,0.06)', color: '#E0E0E0' }
                        : { background: '#FF8C00', color: '#fff' }
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="px-3 py-2 text-sm" style={{ background: 'rgba(255,255,255,0.06)', color: '#E0E0E0' }}>
                    <span className="animate-pulse">...</span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div
              className="flex items-center gap-2 px-3 py-3"
              style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
            >
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Napisz wiadomość..."
                className="flex-1 bg-transparent text-sm text-[#E0E0E0] outline-none placeholder:text-[#E0E0E0]/30"
              />
              <button
                type="button"
                onClick={handleSend}
                className="flex h-8 w-8 items-center justify-center rounded-full transition-opacity hover:opacity-80"
                style={{ background: '#FF8C00' }}
                aria-label="Wyślij"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M22 2L11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bubble */}
      <div className="flex items-end gap-3">
        <AnimatePresence>
          {isBubbleVisible && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 12, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, y: 12, scale: 0.97 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-5 max-w-[220px] rounded-[22px] px-4 py-3 text-sm font-semibold leading-snug text-white shadow-[0_14px_30px_rgba(0,0,0,0.28)]"
              style={{ background: '#FF8C00' }}
            >
              <span
                aria-hidden="true"
                className="absolute bottom-[-10px] right-4 h-5 w-5"
                style={{ background: '#FF8C00', clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
              />
              Potrzebujesz pomocy? Napisz do nas!
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 1 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleOpen}
          className="flex h-14 w-14 items-center justify-center rounded-full shadow-[0_14px_30px_rgba(0,0,0,0.35)]"
          style={{ background: '#FF8C00' }}
          aria-label="Czat"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M7 17.5L3.5 20V6.5C3.5 5.39543 4.39543 4.5 5.5 4.5H18.5C19.6046 4.5 20.5 5.39543 20.5 6.5V15.5C20.5 16.6046 19.6046 17.5 18.5 17.5H7Z"
              stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            />
            <path d="M8 9.5H16" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <path d="M8 13H13" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </motion.button>
      </div>
    </div>
    </>
  )
}
