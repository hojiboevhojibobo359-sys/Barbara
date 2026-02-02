import { Suspense } from 'react'
import { BookingForm } from '@/components/booking-form'

interface BookingPageProps {
  searchParams: {
    service?: string
  }
}

export default function BookingPage({ searchParams }: BookingPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Онлайн запись
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Выберите удобное время и запишитесь на прием онлайн.
            Мы подтвердим вашу запись в ближайшее время.
          </p>
        </div>

        {/* Booking Form */}
        <Suspense fallback={<div className="text-center">Загрузка формы записи...</div>}>
          <BookingForm selectedServiceId={searchParams.service} />
        </Suspense>

        {/* Info Section */}
        <div className="mt-16 bg-white rounded-lg p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Информация о записи
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📅</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Онлайн запись</h3>
              <p className="text-gray-600 text-sm">
                Запишитесь на удобное время в любое время суток
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✅</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Подтверждение</h3>
              <p className="text-gray-600 text-sm">
                Мы свяжемся с вами для подтверждения записи
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔄</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Изменения</h3>
              <p className="text-gray-600 text-sm">
                Можно перенести или отменить запись за 2 часа
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}