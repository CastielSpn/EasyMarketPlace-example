// Обновленный скрипт для добавления тестовых товаров администратором
const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const prisma = new PrismaClient()

async function addTestProductsAsAdmin() {
  try {
    console.log('🚀 Добавление тестовых товаров администратором...')
    
    const adminEmail = 'admin@marketplace.com'
    const adminPassword = 'admin123'
    
    // Входим в систему как администратор
    const admin = await prisma.user.findUnique({
      where: { email: adminEmail }
    })
    
    if (!admin) {
      console.log('❌ Администратор не найден. Запустите: node scripts/create-admin.js')
      return
    }
    
    // Проверяем пароль
    const isValidPassword = await bcrypt.compare(adminPassword, admin.password)
    if (!isValidPassword) {
      console.log('❌ Неверный пароль администратора')
      return
    }
    
    console.log('✅ Аутентификация администратора успешна')
    
    // Тестовые товары
    const testProducts = [
      {
        title: "iPhone 15 Pro",
        description: "Новейший смартфон от Apple с титановым корпусом и чипом A17 Pro. Камера 48 МП с оптическим зумом.",
        price: 99999,
        category: "Электроника",
        stock: 5,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=300&fit=crop",
        userId: admin.id
      },
      {
        title: "MacBook Air M3",
        description: "Ультратонкий ноутбук с чипом M3, 13-дюймовый дисплей Liquid Retina, до 18 часов работы от батареи.",
        price: 129999,
        category: "Электроника",
        stock: 3,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
        userId: admin.id
      },
      {
        title: "Nike Air Max 270",
        description: "Кроссовки с максимальной амортизацией и современным дизайном. Идеальны для повседневной носки.",
        price: 12999,
        category: "Одежда",
        stock: 10,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        userId: admin.id
      },
      {
        title: "Книга 'Clean Code'",
        description: "Классическая книга Роберта Мартина о написании чистого кода. Обязательна для каждого программиста.",
        price: 2999,
        category: "Книги",
        stock: 15,
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
        userId: admin.id
      },
      {
        title: "Велосипед Trek FX 3",
        description: "Гибридный велосипед для города и легких поездок по пересеченной местности. Алюминиевая рама.",
        price: 89999,
        category: "Спорт",
        stock: 2,
        image: "https://picsum.photos/400/300",
        userId: admin.id
      },
      {
        title: "Кофемашина De'Longhi",
        description: "Автоматическая кофемашина с возможностью приготовления эспрессо, капучино и латте. Встроенная кофемолка.",
        price: 45999,
        category: "Дом и сад",
        stock: 4,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
        userId: admin.id
      }
    ]
    
    // Добавляем товары напрямую в базу данных
    console.log('📦 Добавление товаров...')
    for (const product of testProducts) {
      try {
        const createdProduct = await prisma.product.create({
          data: product
        })
        console.log(`✅ Добавлен товар: ${product.title} - ${product.price}₽`)
      } catch (error) {
        console.log(`❌ Ошибка при добавлении ${product.title}:`, error.message)
      }
    }
    
    console.log('🎉 Готово!')
    console.log('🌐 Откройте http://localhost:3000 чтобы увидеть товары')
    console.log('👑 Войдите как администратор: admin@marketplace.com / admin123')
    
  } catch (error) {
    console.error('❌ Ошибка:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

addTestProductsAsAdmin()
