#!/bin/bash

echo "🚀 Инициализация маркетплейса..."

# Проверяем наличие .env файла
if [ ! -f .env ]; then
    echo "❌ Файл .env не найден!"
    echo "📝 Скопируйте env.example в .env и настройте переменные окружения"
    echo "   cp env.example .env"
    exit 1
fi

echo "✅ Файл .env найден"

# Генерируем Prisma Client
echo "🔧 Генерация Prisma Client..."
npx prisma generate

if [ $? -eq 0 ]; then
    echo "✅ Prisma Client сгенерирован"
else
    echo "❌ Ошибка генерации Prisma Client"
    exit 1
fi

# Создаем и применяем миграции
echo "🗄️  Создание миграций базы данных..."
npx prisma migrate dev --name init

if [ $? -eq 0 ]; then
    echo "✅ Миграции применены"
else
    echo "❌ Ошибка применения миграций"
    echo "💡 Убедитесь, что PostgreSQL запущен и DATABASE_URL корректный"
    exit 1
fi

echo "🎉 Инициализация завершена!"
echo "🚀 Запустите приложение командой: npm run dev"
