# 🛍️ Marketplace on Next.js

A mini marketplace built using **Next.js 14 (App Router)**, **TypeScript**, **Prisma**, and **PostgreSQL**.

---

## 🚀 Features

- 🔐 **User Authentication** (Registration/Login)  
- 👑 **Role System** (Administrator/User)  
- 📦 **Product Management** (Admin only)  
- 🛒 **Order System**  
- 🔍 **Product Search & Filtering**  
- 📱 **Responsive Design**  
- 🎨 **Modern UI with Tailwind CSS**

---

## 🧠 Tech Stack

| Layer | Technologies |
|-------|---------------|
| **Frontend** | Next.js 14 (App Router), React, TypeScript |
| **Styling** | Tailwind CSS |
| **Backend** | Next.js API Routes |
| **Database** | PostgreSQL |
| **ORM** | Prisma |
| **Auth** | JWT Tokens |

---

## ⚙️ Installation & Setup

### 1. Clone the Project and Install Dependencies

```bash
npm install
```

### 2. Configure the Database

1. Install **PostgreSQL**  
2. Create a database for the project  
3. Add a `.env` file to the project root:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/marketplace_db"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# JWT
JWT_SECRET="your-jwt-secret-here"
```

### 3. Set Up Prisma

```bash
# Generate Prisma Client
npx prisma generate

# Run Migrations
npx prisma migrate dev --name init
```

### 4. Create an Admin Account

```bash
node scripts/create-admin.js
```

### 5. Configure Images

The `next.config.js` file is pre-configured for external image sources:

- `images.unsplash.com` — sample images  
- `via.placeholder.com` — placeholder images  
- `picsum.photos` — alternative image source  

### 6. Run the App

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

> The app will be available at: **http://localhost:3000**

---

## 👥 User Roles

### 👑 Administrator
- **Email:** `admin@marketplace.com`  
- **Password:** `admin123`  
- **Abilities:**
  - Add, edit, and delete products  
  - Manage all products in the system  
  - Quickly add test products  

### 👤 Regular User
- **Abilities:**
  - View products  
  - Search and filter  
  - Create orders  
  - Register and log in  

---

## 🧱 Project Structure

```
src/
├── app/                    # App Router pages
│   ├── api/                # API routes
│   │   ├── auth/           # Authentication
│   │   └── products/       # Product management
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── add-product/        # Add product
│   ├── my-products/        # My products
│   └── products/[id]/      # Product detail page
├── components/             # React components
│   ├── Header.tsx          # Navigation
│   └── ProductCard.tsx     # Product card
├── lib/                    # Utilities
│   ├── prisma.ts           # Prisma Client
│   └── auth.ts             # Auth utilities
└── types/                  # TypeScript types
    └── index.ts
```

---

## 🔗 API Endpoints

### 🔐 Authentication
| Method | Endpoint | Description |
|--------|-----------|-------------|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Log in a user |

### 🛒 Products
| Method | Endpoint | Description |
|--------|-----------|-------------|
| `GET` | `/api/products` | Get all products |
| `POST` | `/api/products` | Create a new product *(requires auth)* |
| `GET` | `/api/products/[id]` | Get product by ID |
| `PUT` | `/api/products/[id]` | Update product *(requires auth)* |
| `DELETE` | `/api/products/[id]` | Delete product *(requires auth)* |
| `GET` | `/api/products/my` | Get current user's products |

---

## 🗃️ Database Models (Prisma)

- **User** – System users  
- **Product** – Products  
- **Order** – Orders  
- **OrderItem** – Items in an order  

---

## ☁️ Deployment

### ✅ Vercel (Recommended)

1. Connect your repository to **Vercel**  
2. Add all environment variables  
3. Set up a PostgreSQL database (e.g., **Vercel Postgres**)  
4. Deploy — it will run automatically  

### 🧩 Other Platforms

You can deploy this app anywhere Node.js is supported:
- [Railway](https://railway.app)  
- [Render](https://render.com)  
- [DigitalOcean App Platform](https://www.digitalocean.com)  
- [AWS Amplify](https://aws.amazon.com/amplify/)  

---

## 💡 Development Guide

### Adding New Features

1. Create new API routes in `src/app/api/`  
2. Add corresponding pages in `src/app/`  
3. Update the Prisma schema if needed  
4. Run migrations:  
   ```bash
   npx prisma migrate dev
   ```

### Styling

This project uses **Tailwind CSS**.  
All styles are defined directly in components using utility classes.

---

## 🧰 Useful Commands

| Command | Description |
|----------|--------------|
| `npm run dev` | Run the app in development mode |
| `npm run build` | Build the app for production |
| `npm start` | Start the production server |
| `npx prisma generate` | Generate Prisma Client |
| `npx prisma migrate dev` | Apply local database migrations |
| `node scripts/create-admin.js` | Create an admin user |
| `npm install` | Install all dependencies |

---

## 🪪 License

**MIT License**

---

> 💙 Built with Next.js, Prisma, and Tailwind CSS






# Маркетплейс на Next.js

Мини маркетплейс, построенный с использованием Next.js 14 (App Router), TypeScript, Prisma и PostgreSQL.

## Функциональность

- 🔐 Аутентификация пользователей (регистрация/вход)
- 👑 Система ролей (Администратор/Пользователь)
- 📦 Управление товарами (только для администраторов)
- 🛒 Система заказов
- 🔍 Поиск и фильтрация товаров
- 📱 Адаптивный дизайн
- 🎨 Современный UI с Tailwind CSS

## Технологический стек

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT токены

## Установка и запуск

### 1. Клонирование и установка зависимостей

```bash
npm install
```

### 2. Настройка базы данных

1. Установите PostgreSQL
2. Создайте базу данных для проекта
3. Создайте файл `.env` в корне проекта:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/marketplace_db"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# JWT
JWT_SECRET="your-jwt-secret-here"
```

### 3. Настройка Prisma

```bash
# Генерация Prisma Client
npx prisma generate

# Создание и применение миграций
npx prisma migrate dev --name init
```

### 4. Создание администратора

```bash
# Создать администратора
node scripts/create-admin.js
```

### 5. Настройка изображений

Файл `next.config.js` уже настроен для работы с внешними изображениями:
- `images.unsplash.com` - для тестовых изображений
- `via.placeholder.com` - для placeholder изображений
- `picsum.photos` - альтернативный источник изображений

### 6. Запуск приложения

```bash
# Режим разработки
npm run dev

# Сборка для продакшена
npm run build
npm start
```

Приложение будет доступно по адресу: http://localhost:3000

## Роли пользователей

### 👑 Администратор
- **Email**: `admin@marketplace.com`
- **Пароль**: `admin123`
- **Возможности**:
  - Добавлять, редактировать и удалять товары
  - Управлять всеми товарами в системе
  - Быстрое добавление тестовых товаров

### 👤 Обычный пользователь
- **Возможности**:
  - Просматривать товары
  - Искать и фильтровать товары
  - Создавать заказы
  - Регистрироваться и входить в систему

## Структура проекта

```
src/
├── app/                    # App Router страницы
│   ├── api/               # API роуты
│   │   ├── auth/          # Аутентификация
│   │   └── products/      # Управление товарами
│   ├── login/             # Страница входа
│   ├── register/          # Страница регистрации
│   ├── add-product/       # Добавление товара
│   ├── my-products/       # Мои товары
│   └── products/[id]/     # Детальная страница товара
├── components/            # React компоненты
│   ├── Header.tsx        # Навигация
│   └── ProductCard.tsx   # Карточка товара
├── lib/                   # Утилиты
│   ├── prisma.ts         # Prisma Client
│   └── auth.ts           # Функции аутентификации
└── types/                 # TypeScript типы
    └── index.ts
```

## API Endpoints

### Аутентификация
- `POST /api/auth/register` - Регистрация пользователя
- `POST /api/auth/login` - Вход пользователя

### Товары
- `GET /api/products` - Получить список товаров
- `POST /api/products` - Создать товар (требует аутентификации)
- `GET /api/products/[id]` - Получить товар по ID
- `PUT /api/products/[id]` - Обновить товар (требует аутентификации)
- `DELETE /api/products/[id]` - Удалить товар (требует аутентификации)
- `GET /api/products/my` - Получить товары текущего пользователя

## База данных

### Модели Prisma

- **User** - Пользователи системы
- **Product** - Товары
- **Order** - Заказы
- **OrderItem** - Элементы заказа

## Развертывание

### Vercel (рекомендуется)

1. Подключите репозиторий к Vercel
2. Настройте переменные окружения в Vercel
3. Настройте PostgreSQL базу данных (например, через Vercel Postgres)
4. Деплой автоматически выполнится

### Другие платформы

Приложение можно развернуть на любой платформе, поддерживающей Node.js:
- Railway
- Render
- DigitalOcean App Platform
- AWS Amplify

## Разработка

### Добавление новых функций

1. Создайте новые API роуты в `src/app/api/`
2. Добавьте соответствующие страницы в `src/app/`
3. Обновите схему Prisma при необходимости
4. Создайте миграции: `npx prisma migrate dev`

### Стилизация

Проект использует Tailwind CSS. Все стили находятся в компонентах с использованием utility классов.

## Лицензия

MIT License