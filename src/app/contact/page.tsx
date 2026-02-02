import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { ContactForm } from '@/components/contact-form'
import { contactInfo } from '@/data/mockData'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Контакты
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Свяжитесь с нами любым удобным способом
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Как нас найти
                </h2>
                <p className="text-gray-600 mb-8">
                  Мы находимся в центре города. Добро пожаловать в наш барбершоп!
                </p>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <MapPin className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Адрес</h3>
                        <p className="text-gray-600">{contactInfo.address}</p>
                        <button className="text-primary hover:text-primary/80 text-sm mt-2 flex items-center">
                          <Navigation className="h-4 w-4 mr-1" />
                          Показать на карте
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Phone className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Телефон</h3>
                        <p className="text-gray-600">{contactInfo.phone}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          Звоните нам для записи или консультации
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Mail className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                        <p className="text-gray-600">{contactInfo.email}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          Пишите нам для любых вопросов
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Clock className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Часы работы</h3>
                        <div className="space-y-1 text-gray-600">
                          <p>Понедельник - Пятница: {contactInfo.hours.monday}</p>
                          <p>Суббота: {contactInfo.hours.saturday}</p>
                          <p>Воскресенье: {contactInfo.hours.sunday}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Найдите нас на карте
            </h2>
            <p className="text-gray-600">
              Мы расположены в удобном месте в центре города
            </p>
          </div>

          <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Интерактивная карта</p>
              <p className="text-gray-400 text-sm">Здесь будет встроена карта для навигации</p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Дополнительная информация
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Парковка</h3>
                <p className="text-gray-600">
                  Бесплатная парковка доступна рядом с нашим салоном.
                  Также есть платная парковка на территории комплекса.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Wi-Fi</h3>
                <p className="text-gray-600">
                  Бесплатный высокоскоростной Wi-Fi доступен для всех наших клиентов.
                  Пароль можно получить у администратора.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Напитки</h3>
                <p className="text-gray-600">
                  Во время ожидания или процедуры вы можете насладиться кофе,
                  чаем или прохладительными напитками.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Специальные запросы</h3>
                <p className="text-gray-600">
                  Если у вас есть особые пожелания или аллергия,
                  пожалуйста, сообщите нам заранее при записи.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}