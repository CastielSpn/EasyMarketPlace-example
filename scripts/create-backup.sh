#!/bin/bash

# Скрипт для создания резервной копии маркетплейса
# Использование: ./create-backup.sh

echo "🚀 Создание резервной копии маркетплейса..."

# Создаем папку backups если её нет
mkdir -p backups

# Генерируем имя файла с датой и временем
TIMESTAMP=$(date +"%Y-%m-%d-%H%M")
ARCHIVE_NAME="marketplace-backup-$TIMESTAMP.zip"
DB_BACKUP_NAME="dev-backup-$TIMESTAMP.db"

echo "📦 Создание архива проекта..."

# Создаем архив с основными файлами (исключая node_modules, .next, и другие временные файлы)
zip -r "backups/$ARCHIVE_NAME" \
    src/ \
    prisma/ \
    public/ \
    scripts/ \
    *.json \
    *.js \
    *.ts \
    *.md \
    *.mjs \
    -x "node_modules/*" ".next/*" "*.log" "*.tmp"

if [ $? -eq 0 ]; then
    echo "✅ Архив создан: $ARCHIVE_NAME"
else
    echo "❌ Ошибка создания архива"
    exit 1
fi

echo "🗄️ Создание резервной копии базы данных..."

# Копируем базу данных
if [ -f "prisma/dev.db" ]; then
    cp "prisma/dev.db" "backups/$DB_BACKUP_NAME"
    echo "✅ База данных скопирована: $DB_BACKUP_NAME"
else
    echo "⚠️ База данных не найдена: prisma/dev.db"
fi

echo "📋 Создание информации о резервной копии..."

# Создаем файл с информацией о резервной копии
cat > "backups/backup-$TIMESTAMP-info.md" << EOF
# Резервная копия от $(date)

## 📦 Файлы:
- **Архив проекта**: $ARCHIVE_NAME
- **База данных**: $DB_BACKUP_NAME

## 📊 Статистика:
- **Дата создания**: $(date)
- **Размер архива**: $(du -h "backups/$ARCHIVE_NAME" | cut -f1)
- **Размер БД**: $(du -h "backups/$DB_BACKUP_NAME" | cut -f1)

## 🔄 Восстановление:
1. Распаковать $ARCHIVE_NAME
2. Установить зависимости: npm install
3. Скопировать $DB_BACKUP_NAME в prisma/dev.db
4. Сгенерировать Prisma: npx prisma generate
5. Запустить: npm run dev

## 👤 Данные для входа:
- **Админ**: admin@marketplace.com / admin123
- **Тест**: test@example.com / password123
EOF

echo "✅ Информация о резервной копии создана"

echo "🎉 Резервная копия успешно создана!"
echo "📁 Файлы сохранены в папке: backups/"
echo "📋 Информация: backups/backup-$TIMESTAMP-info.md"
