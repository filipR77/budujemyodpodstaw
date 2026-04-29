import OpenAI from 'openai'
import { NextRequest, NextResponse } from 'next/server'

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
Jeśli klient pyta o produkt którego nie ma w ofercie lub o coś niezwiązanego z budowlaniem, grzecznie przekieruj rozmowę na tematy budowlane.`,
      },
      { role: 'user', content: message },
    ],
    max_tokens: 300,
  })

  const reply = completion.choices[0].message.content ?? 'Przepraszam, nie mogłem przetworzyć wiadomości.'

  return NextResponse.json({ reply })
}
