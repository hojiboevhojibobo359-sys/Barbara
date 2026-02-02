'use client'

import { useState } from 'react'
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isToday, isPast } from 'date-fns'
import { ru } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

interface BookingCalendarProps {
  selectedDate: Date | null
  onDateSelect: (date: Date) => void
}

export function BookingCalendar({ selectedDate, onDateSelect }: BookingCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const startDate = startOfWeek(currentMonth, { weekStartsOn: 1 }) // Monday
  const endDate = endOfWeek(addDays(startDate, 34), { weekStartsOn: 1 })
  const days = eachDayOfInterval({ start: startDate, end: endDate })

  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

  const nextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
  }

  const prevMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
  }

  const isDateDisabled = (date: Date) => {
    return isPast(date) && !isToday(date)
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="outline"
          size="sm"
          onClick={prevMonth}
          className="p-2"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <h3 className="text-lg font-semibold text-gray-900">
          {format(currentMonth, 'LLLL yyyy', { locale: ru })}
        </h3>

        <Button
          variant="outline"
          size="sm"
          onClick={nextMonth}
          className="p-2"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Week Days Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const isCurrentMonth = day.getMonth() === currentMonth.getMonth()
          const isSelected = selectedDate && isSameDay(day, selectedDate)
          const isDisabled = isDateDisabled(day)

          return (
            <button
              key={day.toISOString()}
              onClick={() => !isDisabled && onDateSelect(day)}
              disabled={isDisabled}
              className={cn(
                "h-10 w-10 text-sm rounded-lg transition-colors",
                isCurrentMonth ? "text-gray-900" : "text-gray-400",
                isSelected && "bg-primary text-white",
                !isSelected && isCurrentMonth && !isDisabled && "hover:bg-gray-100",
                isDisabled && "text-gray-300 cursor-not-allowed",
                isToday(day) && !isSelected && "bg-blue-50 text-blue-600"
              )}
            >
              {format(day, 'd')}
            </button>
          )
        })}
      </div>

      {selectedDate && (
        <div className="mt-4 p-3 bg-primary/10 rounded-lg">
          <p className="text-sm text-gray-600">
            Выбранная дата: <span className="font-semibold text-primary">
              {format(selectedDate, 'dd MMMM yyyy', { locale: ru })}
            </span>
          </p>
        </div>
      )}
    </div>
  )
}