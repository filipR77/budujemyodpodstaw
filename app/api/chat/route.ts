import OpenAI from 'openai'
import { NextRequest, NextResponse } from 'next/server'
import { PRODUCTS_DATA } from '@/data/products'

const productList = PRODUCTS_DATA.map(p =>
  `- ID: ${p.id} | Nazwa: ${p.name} | Kategoria: ${p.category} | Cena: ${p.price} zł`
).join('\n')

export async function POST(req: NextRequest) {
  const { message } = await req.json()

  if (!message?.trim()) {
    return NextResponse.json({ error: 'Brak wiadomości' }, { status: 400 })
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `Jesteś pomocnym asystentem sklepu budowlanego "Budujemy od Podstaw".
Pomagasz klientom z pytaniami dotyczącymi materiałów budowlanych, remontów i wykończeń.
Odpowiadaj krótko, konkretnie i po polsku.
Jeśli klient pyta o produkt którego nie ma w ofercie lub o coś niezwiązanego z budowlaniem, grzecznie przekieruj rozmowę na tematy budowlane.

Oto lista dostępnych produktów w sklepie:
${productList}

WAŻNE: Zawsze odpowiadaj w formacie JSON:
{
  "reply": "twoja odpowiedź tekstowa tutaj",
  "addToCart": ["id_produktu1", "id_produktu2"]
}

Pole "addToCart" wypełnij ID produktów tylko wtedy, gdy klient wyraźnie prosi o dodanie produktów do koszyka (np. "dodaj do koszyka", "chcę kupić", "dodaj mi to"). W pozostałych przypadkach ustaw "addToCart" na null lub [].
Używaj tylko ID produktów z powyższej listy.`,
      },
      { role: 'user', content: message },
    ],
    max_tokens: 400,
    response_format: { type: 'json_object' },
  })

  const raw = completion.choices[0].message.content ?? '{}'
  let parsed: { reply?: string; addToCart?: string[] | null } = {}
  try {
    parsed = JSON.parse(raw)
  } catch {
    parsed = { reply: raw, addToCart: null }
  }

  const reply = parsed.reply ?? 'Przepraszam, nie mogłem przetworzyć wiadomości.'
  const addToCart = Array.isArray(parsed.addToCart) ? parsed.addToCart : null

  return NextResponse.json({ reply, addToCart })
}
