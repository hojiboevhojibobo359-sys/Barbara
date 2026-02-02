export interface Service {
  id: string
  name: string
  description: string
  duration: number // in minutes
  price: number
  category: string
  image?: string
}

export interface PricingPackage {
  id: string
  name: string
  description: string
  services: Service[]
  totalPrice: number
  discount?: number
  popular?: boolean
}

export interface Booking {
  id: string
  userId: string
  serviceId: string
  date: Date
  time: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  notes?: string
  createdAt: Date
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: 'user' | 'admin'
  avatar?: string
}

export interface ContactInfo {
  address: string
  phone: string
  email: string
  hours: {
    monday: string
    tuesday: string
    wednesday: string
    thursday: string
    friday: string
    saturday: string
    sunday: string
  }
}

export interface TelegramMessage {
  chat_id: string
  text: string
  parse_mode?: 'HTML' | 'Markdown'
}