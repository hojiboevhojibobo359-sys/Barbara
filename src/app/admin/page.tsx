'use client'

import { useState } from 'react'
import { Calendar, Users, DollarSign, Settings, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

// Mock data for admin dashboard
const mockStats = {
  totalBookings: 45,
  todayBookings: 8,
  totalRevenue: 67500,
  pendingBookings: 12,
}

const mockBookings = [
  {
    id: '1',
    customerName: 'Алексей Иванов',
    serviceName: 'Классическая стрижка',
    date: '2026-02-15',
    time: '14:00',
    status: 'confirmed',
    price: 1500,
    phone: '+7 (999) 123-45-67',
  },
  {
    id: '2',
    customerName: 'Дмитрий Петров',
    serviceName: 'Бритье бороды',
    date: '2026-02-15',
    time: '16:30',
    status: 'pending',
    price: 800,
    phone: '+7 (999) 987-65-43',
  },
  {
    id: '3',
    customerName: 'Сергей Сидоров',
    serviceName: 'Комплексный уход',
    date: '2026-02-16',
    time: '10:00',
    status: 'completed',
    price: 2800,
    phone: '+7 (999) 555-12-34',
  },
]

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-green-100 text-green-800',
  completed: 'bg-blue-100 text-blue-800',
  cancelled: 'bg-red-100 text-red-800',
}

const statusLabels = {
  pending: 'Ожидает',
  confirmed: 'Подтверждена',
  completed: 'Завершена',
  cancelled: 'Отменена',
}

export default function AdminDashboard() {
  const [selectedTab, setSelectedTab] = useState<'bookings' | 'services' | 'settings'>('bookings')

  const updateBookingStatus = (bookingId: string, status: string) => {
    // In a real app, this would update the booking status
    console.log(`Updating booking ${bookingId} to ${status}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-gray-900">Админ-панель</h1>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Настройки
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-primary" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Всего записей</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.totalBookings}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Сегодня</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.todayBookings}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Выручка</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.totalRevenue.toLocaleString()}₽</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertCircle className="h-8 w-8 text-yellow-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Ожидают</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.pendingBookings}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'bookings', label: 'Записи', icon: Calendar },
              { id: 'services', label: 'Услуги', icon: Settings },
              { id: 'settings', label: 'Настройки', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
                  className={`flex items-center px-1 py-2 border-b-2 font-medium text-sm ${
                    selectedTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Tab Content */}
        {selectedTab === 'bookings' && (
          <Card>
            <CardHeader>
              <CardTitle>Управление записями</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{booking.customerName}</h3>
                        <p className="text-sm text-gray-600">{booking.serviceName}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(booking.date).toLocaleDateString('ru-RU')} в {booking.time}
                        </p>
                        <p className="text-sm text-gray-500">{booking.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{booking.price}₽</div>
                        <Badge className={statusColors[booking.status as keyof typeof statusColors]}>
                          {statusLabels[booking.status as keyof typeof statusLabels]}
                        </Badge>
                      </div>

                      <div className="flex space-x-2">
                        {booking.status === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                            >
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {selectedTab === 'services' && (
          <Card>
            <CardHeader>
              <CardTitle>Управление услугами</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Управление услугами будет доступно в полной версии</p>
                <Button className="mt-4">Добавить услугу</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedTab === 'settings' && (
          <Card>
            <CardHeader>
              <CardTitle>Настройки</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Настройки системы будут доступны в полной версии</p>
                <Button className="mt-4">Открыть настройки</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}