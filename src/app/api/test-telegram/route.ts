import { NextRequest, NextResponse } from 'next/server'
import { TelegramService } from '@/lib/telegram'

export async function POST(request: NextRequest) {
  try {
    const { type } = await request.json()

    let result

    if (type === 'booking') {
      // Test-Buchung senden
      result = await TelegramService.sendBookingNotification({
        serviceName: 'Test-Schnitt',
        customerName: 'Testkunde',
        date: '15.02.2026',
        time: '14:00',
        phone: '+49 123 456789',
      })
    } else if (type === 'contact') {
      // Test-Kontaktnachricht senden
      result = await TelegramService.sendContactFormNotification({
        name: 'Testkunde',
        email: 'test@example.com',
        phone: '+49 123 456789',
        message: 'Das ist eine Test-Nachricht von der BarberShop Website.',
      })
    } else {
      // Einfache Test-Nachricht
      result = await TelegramService.sendMessage({
        chat_id: process.env.TELEGRAM_CHAT_ID!,
        text: `🧪 API-Test von BarberShop\n\nZeit: ${new Date().toLocaleString('de-DE')}\nTyp: ${type || 'allgemein'}`,
        parse_mode: 'Markdown',
      })
    }

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Test-Nachricht erfolgreich gesendet! Überprüfen Sie Ihren Telegram-Chat.',
      })
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error || 'Unbekannter Fehler',
        },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Interner Serverfehler',
      },
      { status: 500 }
    )
  }
}