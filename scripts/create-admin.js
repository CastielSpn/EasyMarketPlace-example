// Скрипт для создания администратора
const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function createAdmin() {
  try {
    console.log('🔧 Создание администратора...')
    
    const adminEmail = 'admin@marketplace.com'
    const adminPassword = 'admin123'
    
    // Проверяем, существует ли уже администратор
    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminEmail }
    })
    
    if (existingAdmin) {
      console.log('ℹ️  Администратор уже существует')
      
      // Обновляем роль на ADMIN
      await prisma.user.update({
        where: { email: adminEmail },
        data: { role: 'ADMIN' }
      })
      
      console.log('✅ Роль администратора установлена')
      return
    }
    
    // Хешируем пароль
    const hashedPassword = await bcrypt.hash(adminPassword, 12)
    
    // Создаем администратора
    const admin = await prisma.user.create({
      data: {
        email: adminEmail,
        name: 'Администратор',
        password: hashedPassword,
        role: 'ADMIN'
      }
    })
    
    console.log('✅ Администратор создан!')
    console.log('📧 Email:', adminEmail)
    console.log('🔑 Пароль:', adminPassword)
    console.log('')
    console.log('🌐 Теперь вы можете войти как администратор и добавлять товары')
    
  } catch (error) {
    console.error('❌ Ошибка создания администратора:', error)
  } finally {
    await prisma.$disconnect()
  }
}

createAdmin()
