import Link from 'next/link'
import { Check, Star, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { pricingPackages, services } from '@/data/mockData'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Цены и пакеты услуг
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Выберите подходящий пакет услуг или закажите индивидуальные процедуры
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {pricingPackages.map((pkg) => (
              <Card
                key={pkg.id}
                className={`relative hover:shadow-xl transition-all duration-300 ${
                  pkg.popular ? 'ring-2 ring-primary shadow-lg scale-105' : 'hover:-translate-y-1'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Популярный выбор
                    </span>
                  </div>
                )}

                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                  <p className="text-gray-600">{pkg.description}</p>
                  <div className="mt-4">
                    {pkg.discount ? (
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-4xl font-bold text-primary">
                          {Math.round(pkg.totalPrice * (1 - pkg.discount / 100))}₽
                        </span>
                        <span className="text-lg text-gray-500 line-through">
                          {pkg.totalPrice}₽
                        </span>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-semibold">
                          -{pkg.discount}%
                        </span>
                      </div>
                    ) : (
                      <span className="text-4xl font-bold text-primary">
                        {pkg.totalPrice}₽
                      </span>
                    )}
                  </div>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {pkg.services.map((service) => (
                      <li key={service.id} className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">
                          {service.name} - {service.price}₽ ({service.duration} мин)
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/booking" className="w-full">
                    <Button
                      className="w-full"
                      size="lg"
                      variant={pkg.popular ? "default" : "outline"}
                    >
                      Выбрать пакет
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Индивидуальные услуги
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Вы можете заказать любую услугу отдельно или составить свой собственный пакет
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {service.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-primary">
                      {service.price}₽
                    </span>
                    <span className="text-sm text-gray-500">
                      {service.duration} мин
                    </span>
                  </div>

                  <Link href="/booking" className="w-full">
                    <Button className="w-full" size="sm">
                      Заказать
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Часто задаваемые вопросы
            </h2>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Можно ли отменить или перенести запись?
              </h3>
              <p className="text-gray-600">
                Да, вы можете отменить или перенести запись не позднее чем за 2 часа до назначенного времени.
                Для этого свяжитесь с нами по телефону или через личный кабинет.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Предоставляете ли вы гарантии на услуги?
              </h3>
              <p className="text-gray-600">
                Мы гарантируем высокое качество всех наших услуг. Если результат вас не устроит,
                мы бесплатно исправим все недочеты в течение 24 часов после посещения.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Можно ли оплатить картой?
              </h3>
              <p className="text-gray-600">
                Да, мы принимаем оплату наличными, банковскими картами и через систему бесконтактной оплаты.
                Также доступна оплата через мобильные приложения.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Остались вопросы?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Свяжитесь с нами, и мы с радостью ответим на все ваши вопросы
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                Связаться с нами
              </Button>
            </Link>
            <Link href="/booking">
              <Button size="lg" variant="outline" className="text-lg px-8 py-4 bg-transparent border-white text-white hover:bg-white hover:text-primary">
                Записаться сейчас
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}