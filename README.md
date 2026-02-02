# BarberShop - Профессиональный барбершоп

Современное веб-приложение для барбершопа с системой онлайн-бронирования, админ-панелью и интеграцией Telegram.

## 🚀 Возможности

- **Адаптивный дизайн** - Полностью responsive, mobile-first подход
- **Онлайн-бронирование** - Календарь и система записи на прием
- **Управление услугами** - Каталог услуг с ценами и описаниями
- **Админ-панель** - Управление записями, услугами и настройками
- **Telegram интеграция** - Уведомления о новых записях
- **Профиль пользователя** - История записей и настройки

## 🛠 Технологии

- **Next.js 16** - React фреймворк с App Router
- **TypeScript** - Типизированный JavaScript
- **Tailwind CSS** - Утилитарный CSS фреймворк
- **Lucide React** - Иконки
- **React Hook Form** - Формы с валидацией
- **Zod** - Схемы валидации
- **date-fns** - Работа с датами

## 📁 Структура проекта

```
src/
├── app/                    # Next.js App Router
│   ├── admin/             # Админ-панель
│   ├── booking/           # Страница бронирования
│   ├── contact/           # Контакты
│   ├── pricing/           # Цены
│   ├── profile/           # Профиль пользователя
│   ├── services/          # Услуги
│   └── layout.tsx         # Главный layout
├── components/            # React компоненты
│   ├── layout/           # Layout компоненты
│   ├── ui/               # UI компоненты
│   └── ...
├── data/                 # Mock данные
├── lib/                  # Утилиты и API
├── types/                # TypeScript типы
└── utils/                # Вспомогательные функции
```

## 🚀 Быстрый старт

### 1. Клонирование и установка

```bash
# Клонировать репозиторий
git clone https://github.com/yourusername/barbershop.git
cd barbershop

# Установить зависимости
npm install
```

### 2. Настройка переменных окружения

Создайте файл `.env.local` на основе `.env.example`:

```bash
cp .env.example .env.local
```

Заполните переменные для Telegram интеграции:

```env
# Telegram Bot Configuration
TELEGRAM_BOT_TOKEN=8440732021:AAFymCO7wPYe52_ZOSX6_0TLSZhze8DfqhQ
TELEGRAM_CHAT_ID=8438548019

# Next.js Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Получение Telegram токенов

1. **Bot Token:**
   - Напишите [@BotFather](https://t.me/botfather) в Telegram
   - Создайте нового бота командой `/newbot`
   - Скопируйте токен бота

2. **Chat ID:**
   - Добавьте бота в чат или группу
   - Отправьте сообщение боту
   - Перейдите по URL: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
   - Найдите `"chat":{"id":...}` в ответе

### 4. Запуск приложения

```bash
# Режим разработки
npm run dev

# Сборка для продакшена
npm run build
npm start
```

Приложение будет доступно на [http://localhost:3000](http://localhost:3000)

## 📱 Страницы приложения

- **/** - Главная страница с hero-секцией и обзором услуг
- **/services** - Каталог услуг
- **/pricing** - Цены и пакеты услуг
- **/booking** - Онлайн-бронирование
- **/contact** - Контакты и обратная связь
- **/profile** - Профиль пользователя
- **/admin** - Админ-панель

## 🔧 Скрипты

```bash
npm run dev      # Запуск в режиме разработки
npm run build    # Сборка для продакшена
npm run start    # Запуск продакшен версии
npm run lint     # Проверка ESLint
```

## 🚀 Деплой

### Vercel (рекомендуется)

1. Подключите репозиторий к [Vercel](https://vercel.com)
2. Добавьте переменные окружения в настройках проекта
3. Деплой произойдет автоматически

### Другие платформы

Приложение совместимо с любым хостингом, поддерживающим Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🤝 Разработка

### Добавление новых услуг

Отредактируйте файл `src/data/mockData.ts`:

```typescript
export const services: Service[] = [
  // Добавьте новые услуги здесь
  {
    id: 'new-service',
    name: 'Новая услуга',
    description: 'Описание услуги',
    duration: 60,
    price: 2000,
    category: 'Категория',
  },
]
```

### Кастомизация стилей

Проект использует Tailwind CSS. Основные стили в `src/app/globals.css`.

### Добавление новых страниц

1. Создайте папку в `src/app/`
2. Добавьте `page.tsx`
3. Страница автоматически станет доступной по URL

## 📞 Поддержка

Если у вас возникли вопросы или проблемы:

1. Проверьте [Issues](https://github.com/yourusername/barbershop/issues) на GitHub
2. Создайте новый issue с подробным описанием проблемы
3. Свяжитесь с разработчиком

## 📄 Лицензия

MIT License - см. файл [LICENSE](LICENSE) для подробностей.

## 🙏 Благодарности

- [Next.js](https://nextjs.org/) - React фреймворк
- [Tailwind CSS](https://tailwindcss.com/) - CSS фреймворк
- [Lucide](https://lucide.dev/) - Иконки
- [Telegram Bot API](https://core.telegram.org/bots/api) - API для ботов