# ⚙️ Marketplace Launch Instructions

This guide explains how to quickly set up and run the marketplace project.

---

## 🚀 Quick Start

### 1. Create a `.env` file in the project root

```env
# Database - using SQLite for simplicity
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here-change-in-production"
NEXTAUTH_URL="http://localhost:3000"

# JWT
JWT_SECRET="your-jwt-secret-here-change-in-production"
```

### 2. Initialize the Database

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 3. Run the Application

```bash
npm run dev
```

> The application will be available at: **http://localhost:3000**

---

## 🗄️ Alternative Setup (Using PostgreSQL)

If you prefer to use **PostgreSQL** instead of SQLite:

1. Install **PostgreSQL**  
2. Create a new database  
3. Update your `prisma/schema.prisma` file:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
4. Update your `.env` file:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/marketplace_db"
   ```

---

## 🧰 Useful Commands

| Command | Description |
|----------|--------------|
| `npm run dev` | Run the app in development mode |
| `npm run build` | Build the app for production |
| `npm run db:studio` | Open Prisma Studio to browse the database |
| `npm run db:migrate` | Create a new database migration |
| `npx prisma generate` | Generate Prisma client |
| `npx prisma migrate dev` | Apply migrations to your database |

---

> 💙 Built with Next.js, Prisma, and SQLite/PostgreSQL





# Инструкции по запуску маркетплейса

## Быстрый запуск

### 1. Создайте файл .env в корне проекта:
```env
# Database - используем SQLite для простоты
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here-change-in-production"
NEXTAUTH_URL="http://localhost:3000"

# JWT
JWT_SECRET="your-jwt-secret-here-change-in-production"
```

### 2. Инициализируйте базу данных:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 3. Запустите приложение:
```bash
npm run dev
```

Приложение будет доступно по адресу: http://localhost:3000

## Альтернативный способ (с PostgreSQL)

Если хотите использовать PostgreSQL:

1. Установите PostgreSQL
2. Создайте базу данных
3. Измените в prisma/schema.prisma:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
4. В .env укажите:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/marketplace_db"
   ```

## Полезные команды

- `npm run dev` - запуск в режиме разработки
- `npm run build` - сборка для продакшена
- `npm run db:studio` - открыть Prisma Studio для просмотра БД
- `npm run db:migrate` - создать новую миграцию
