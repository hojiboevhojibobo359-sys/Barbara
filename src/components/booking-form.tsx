'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BookingCalendar } from '@/components/booking-calendar'
import { TelegramService } from '@/lib/telegram'
import { services } from '@/data/mockData'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

const bookingSchema = z.object({
  serviceId: z.string().min(1, 'Выберите услугу'),
  name: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
  phone: z.string().min(10, 'Введите корректный номер телефона'),
  email: z.string().email('Введите корректный email'),
  notes: z.string().optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

interface BookingFormProps {
  selectedServiceId?: string
}

export function BookingForm({ selectedServiceId }: BookingFormProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceId: selectedServiceId || '',
    },
  })

  const selectedServiceIdValue = watch('serviceId')
  const selectedService = services.find(s => s.id === selectedServiceIdValue)

  // Generate time slots (9:00 to 20:00)
  const timeSlots = []
  for (let hour = 9; hour <= 20; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      if (hour === 20 && minute === 30) break // Stop at 20:00
      const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
      timeSlots.push(timeString)
    }
  }

  const onSubmit = async (data: BookingFormData) => {
    if (!selectedDate || !selectedTime) {
      setSubmitStatus('error')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const booking = {
        serviceName: selectedService?.name || 'Неизвестная услуга',
        customerName: data.name,
        date: format(selectedDate, 'dd.MM.yyyy'),
        time: selectedTime,
        phone: data.phone,
      }

      const result = await TelegramService.sendBookingNotification(booking)

      if (result.success) {
        setSubmitStatus('success')
        reset()
        setSelectedDate(null)
        setSelectedTime('')
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-center">Записаться на прием</CardTitle>
          <p className="text-gray-600 text-center">
            Выберите дату, время и заполните информацию о себе
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Service Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Выберите услугу *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {services.map((service) => (
                  <label
                    key={service.id}
                    className="relative flex items-center p-4 border border-gray-200 rounded-lg hover:border-primary cursor-pointer"
                  >
                    <input
                      {...register('serviceId')}
                      type="radio"
                      value={service.id}
                      className="sr-only"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{service.name}</div>
                      <div className="text-sm text-gray-500">{service.price}₽ • {service.duration} мин</div>
                    </div>
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex items-center justify-center">
                      <div className={`w-2 h-2 rounded-full ${
                        selectedServiceIdValue === service.id ? 'bg-primary' : ''
                      }`} />
                    </div>
                  </label>
                ))}
              </div>
              {errors.serviceId && (
                <p className="mt-1 text-sm text-red-600">{errors.serviceId.message}</p>
              )}
            </div>

            {/* Date Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Выберите дату *
              </label>
              <BookingCalendar
                selectedDate={selectedDate}
                onDateSelect={setSelectedDate}
              />
              {!selectedDate && (
                <p className="mt-2 text-sm text-red-600">Пожалуйста, выберите дату</p>
              )}
            </div>

            {/* Time Selection */}
            {selectedDate && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Выберите время *
                </label>
                <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`p-3 text-sm border rounded-lg transition-colors ${
                        selectedTime === time
                          ? 'bg-primary text-white border-primary'
                          : 'border-gray-200 hover:border-primary hover:bg-primary/5'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
                {!selectedTime && (
                  <p className="mt-2 text-sm text-red-600">Пожалуйста, выберите время</p>
                )}
              </div>
            )}

            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Имя *
                </label>
                <input
                  {...register('name')}
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Ваше имя"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Телефон *
                </label>
                <input
                  {...register('phone')}
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="+7 (999) 123-45-67"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                {...register('email')}
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                Дополнительные пожелания
              </label>
              <textarea
                {...register('notes')}
                id="notes"
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                placeholder="Расскажите о ваших пожеланиях или особенностях..."
              />
            </div>

            {/* Summary */}
            {selectedService && selectedDate && selectedTime && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Ваша запись:</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><strong>Услуга:</strong> {selectedService.name}</p>
                  <p><strong>Дата:</strong> {format(selectedDate, 'dd MMMM yyyy', { locale: ru })}</p>
                  <p><strong>Время:</strong> {selectedTime}</p>
                  <p><strong>Длительность:</strong> {selectedService.duration} мин</p>
                  <p><strong>Стоимость:</strong> {selectedService.price}₽</p>
                </div>
              </div>
            )}

            {submitStatus === 'success' && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800">
                  Спасибо! Ваша запись оформлена. Мы свяжемся с вами для подтверждения.
                </p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800">
                  Произошла ошибка при оформлении записи. Попробуйте еще раз или свяжитесь с нами по телефону.
                </p>
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isSubmitting || !selectedDate || !selectedTime}
            >
              {isSubmitting ? 'Оформление записи...' : 'Записаться'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}