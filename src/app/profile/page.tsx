import { Calendar, Clock, Phone, Mail, User, Settings, History } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

// Mock user data
const mockUser = {
  id: '1',
  name: 'Алексей Иванов',
  email: 'alexey@example.com',
  phone: '+7 (999) 123-45-67',
  avatar: null,
}

// Mock booking history
const mockBookings = [
  {
    id: '1',
    serviceName: 'Классическая стрижка',
    date: '2026-02-15',
    time: '14:00',
    status: 'completed',
    price: 1500,
  },
  {
    id: '2',
    serviceName: 'Бритье бороды',
    date: '2026-02-20',
    time: '16:30',
    status: 'confirmed',
    price: 800,
  },
  {
    id: '3',
    serviceName: 'Комплексный уход',
    date: '2026-02-25',
    time: '10:00',
    status: 'pending',
    price: 2800,
  },
]

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-green-100 text-green-800',
  completed: 'bg-blue-100 text-blue-800',
  cancelled: 'bg-red-100 text-red-800',
}

const statusLabels = {
  pending: 'Ожидает подтверждения',
  confirmed: 'Подтверждена',
  completed: 'Завершена',
  cancelled: 'Отменена',
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="h-10 w-10 text-primary" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">{mockUser.name}</h1>
              <p className="text-gray-600 mt-1">Клиент барбершопа</p>
            </div>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Настройки
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Личные данные
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">{mockUser.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">{mockUser.phone}</span>
                </div>
                <Button variant="outline" className="w-full mt-6">
                  Редактировать профиль
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Booking History */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <History className="h-5 w-5 mr-2" />
                  История записей
                </CardTitle>
              </CardHeader>
              <CardContent>
                {mockBookings.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">У вас пока нет записей</p>
                    <Button className="mt-4">
                      Записаться на прием
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {mockBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-lg">✂️</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {booking.serviceName}
                            </h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                              <span className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                {new Date(booking.date).toLocaleDateString('ru-RU')}
                              </span>
                              <span className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                {booking.time}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="font-semibold text-gray-900">
                              {booking.price}₽
                            </div>
                            <Badge className={statusColors[booking.status as keyof typeof statusColors]}>
                              {statusLabels[booking.status as keyof typeof statusLabels]}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Быстрые действия</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-16 flex-col">
                  <Calendar className="h-6 w-6 mb-2" />
                  Новая запись
                </Button>
                <Button variant="outline" className="h-16 flex-col">
                  <Phone className="h-6 w-6 mb-2" />
                  Позвонить нам
                </Button>
                <Button variant="outline" className="h-16 flex-col">
                  <Mail className="h-6 w-6 mb-2" />
                  Написать нам
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}