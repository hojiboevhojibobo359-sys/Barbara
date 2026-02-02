import { Service, PricingPackage, ContactInfo } from '@/types'

export const services: Service[] = [
  {
    id: '1',
    name: 'Классическая стрижка',
    description: 'Традиционная стрижка волос с использованием ножниц и машинки',
    duration: 45,
    price: 1500,
    category: 'Стрижки',
  },
  {
    id: '2',
    name: 'Модная стрижка',
    description: 'Современная стрижка с учетом последних тенденций моды',
    duration: 60,
    price: 2000,
    category: 'Стрижки',
  },
  {
    id: '3',
    name: 'Бритье бороды',
    description: 'Профессиональное бритье и оформление бороды',
    duration: 30,
    price: 800,
    category: 'Борода',
  },
  {
    id: '4',
    name: 'Оформление усов',
    description: 'Аккуратное оформление усов с использованием профессиональных инструментов',
    duration: 20,
    price: 500,
    category: 'Борода',
  },
  {
    id: '5',
    name: 'Комплексный уход',
    description: 'Стрижка + бритье бороды + укладка',
    duration: 90,
    price: 2800,
    category: 'Комплекс',
  },
  {
    id: '6',
    name: 'Укладка волос',
    description: 'Профессиональная укладка волос с использованием стайлинговых средств',
    duration: 30,
    price: 600,
    category: 'Укладка',
  },
]

export const pricingPackages: PricingPackage[] = [
  {
    id: 'basic',
    name: 'Базовый',
    description: 'Классическая стрижка с минимальным уходом',
    services: services.slice(0, 1),
    totalPrice: 1500,
  },
  {
    id: 'premium',
    name: 'Премиум',
    description: 'Полный комплекс услуг для ухоженного вида',
    services: services.slice(0, 3),
    totalPrice: 3800,
    discount: 10,
    popular: true,
  },
  {
    id: 'vip',
    name: 'VIP',
    description: 'Максимальный уровень сервиса с индивидуальным подходом',
    services: services.slice(0, 4),
    totalPrice: 5000,
    discount: 15,
  },
]

export const contactInfo: ContactInfo = {
  address: 'ул. Ленина, 123, Москва',
  phone: '+7 (495) 123-45-67',
  email: 'info@barber.com',
  hours: {
    monday: '9:00 - 20:00',
    tuesday: '9:00 - 20:00',
    wednesday: '9:00 - 20:00',
    thursday: '9:00 - 20:00',
    friday: '9:00 - 20:00',
    saturday: '10:00 - 18:00',
    sunday: 'Закрыто',
  },
}