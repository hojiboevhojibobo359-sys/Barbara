import { TelegramMessage } from '@/types'

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID

export class TelegramService {
  private static baseUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`

  static async sendMessage(message: TelegramMessage) {
    try {
      if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
        console.warn('Telegram credentials not configured')
        return { success: false, error: 'Telegram credentials not configured' }
      }

      const response = await fetch(`${this.baseUrl}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...message,
          chat_id: TELEGRAM_CHAT_ID,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.description || 'Failed to send Telegram message')
      }

      return { success: true, data }
    } catch (error) {
      console.error('Telegram API error:', error)
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
    }
  }

  static async sendBookingNotification(booking: {
    serviceName: string
    customerName: string
    date: string
    time: string
    phone?: string
  }) {
    const message = `
🗓️ *Новая запись в барбершоп*

👤 Клиент: ${booking.customerName}
✂️ Услуга: ${booking.serviceName}
📅 Дата: ${booking.date}
⏰ Время: ${booking.time}
${booking.phone ? `📞 Телефон: ${booking.phone}` : ''}

Пожалуйста, подтвердите запись в админ-панели.
    `.trim()

    return this.sendMessage({
      chat_id: TELEGRAM_CHAT_ID!,
      text: message,
      parse_mode: 'Markdown',
    })
  }

  static async sendContactFormNotification(contact: {
    name: string
    email: string
    phone?: string
    message: string
  }) {
    const message = `
💬 *Новое сообщение с сайта*

👤 Имя: ${contact.name}
📧 Email: ${contact.email}
${contact.phone ? `📞 Телефон: ${contact.phone}` : ''}
💌 Сообщение:
${contact.message}
    `.trim()

    return this.sendMessage({
      chat_id: TELEGRAM_CHAT_ID!,
      text: message,
      parse_mode: 'Markdown',
    })
  }
}