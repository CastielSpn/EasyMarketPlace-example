# Исправление проблемы с изображениями

## ✅ Проблема решена!

Ошибка `Invalid src prop` возникала из-за того, что Next.js требует настройки внешних доменов для изображений.

## 🔧 Что было сделано:

### 1. Создан файл `next.config.js`
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      }
    ],
  },
}

module.exports = nextConfig
```

### 2. Обновлены компоненты
- **ProductCard** - добавлен fallback для ошибок загрузки изображений
- **ProductDetail** - добавлен fallback для ошибок загрузки изображений
- **ImageUpload** - новый компонент для загрузки изображений

### 3. Перезапущен сервер
После изменения `next.config.js` необходимо перезапустить сервер разработки.

## 🎯 Результат:

- ✅ Изображения Unsplash теперь загружаются корректно
- ✅ Fallback изображения при ошибках загрузки
- ✅ Улучшенный UX для загрузки изображений
- ✅ Поддержка drag & drop для файлов

## 📱 Как использовать:

1. **Откройте** http://localhost:3000
2. **Войдите как администратор**: admin@marketplace.com / admin123
3. **Перейдите в "Управление товарами"** или "Быстрое добавление"
4. **Изображения теперь отображаются корректно!**

## 🔗 Поддерживаемые источники изображений:

- `images.unsplash.com` - высококачественные фотографии
- `via.placeholder.com` - placeholder изображения
- `picsum.photos` - случайные изображения для тестирования

**Проблема полностью решена!** 🎉
