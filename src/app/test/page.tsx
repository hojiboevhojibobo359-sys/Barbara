'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function TestPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<{ success?: boolean; message?: string; error?: string } | null>(null)

  const testTelegram = async (type: string) => {
    setIsLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/test-telegram', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type }),
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      setResult({
        success: false,
        error: 'Netzwerkfehler beim Testen',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🧪 Telegram Test-Seite
          </h1>
          <p className="text-gray-600">
            Testen Sie die Telegram-Integration Ihrer BarberShop-Anwendung
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📅 Buchungs-Test</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Sendet eine Test-Buchungsnachricht an Telegram
              </p>
              <Button
                onClick={() => testTelegram('booking')}
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? 'Senden...' : 'Buchung testen'}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">💬 Kontakt-Test</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Sendet eine Test-Kontaktnachricht an Telegram
              </p>
              <Button
                onClick={() => testTelegram('contact')}
                disabled={isLoading}
                className="w-full"
              >
                Kontakt testen
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📨 Einfache Nachricht</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Sendet eine einfache Test-Nachricht an Telegram
              </p>
              <Button
                onClick={() => testTelegram('simple')}
                disabled={isLoading}
                className="w-full"
              >
                Nachricht senden
              </Button>
            </CardContent>
          </Card>
        </div>

        {result && (
          <Card className={result.success ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <span className="text-2xl mr-3">
                  {result.success ? '✅' : '❌'}
                </span>
                <div>
                  <h3 className={`font-semibold ${result.success ? 'text-green-800' : 'text-red-800'}`}>
                    {result.success ? 'Erfolg!' : 'Fehler!'}
                  </h3>
                  <p className={`text-sm ${result.success ? 'text-green-700' : 'text-red-700'}`}>
                    {result.message || result.error}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Überprüfen Sie Ihren Telegram-Chat für die Test-Nachrichten.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Bot: @Barbershodeitschlandp_bot
          </p>
        </div>
      </div>
    </div>
  )
}