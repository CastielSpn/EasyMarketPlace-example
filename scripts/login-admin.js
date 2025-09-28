// Используем встроенный fetch Node.js 18+

// Устанавливаем тот же секрет, что и в приложении
process.env.JWT_SECRET = 'fallback-secret'

async function loginAdmin() {
  try {
    console.log('🔐 Входим как администратор...')
    
    const response = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'admin@marketplace.com',
        password: 'admin123'
      })
    })

    const data = await response.json()

    if (response.ok) {
      console.log('✅ Успешный вход!')
      console.log('👤 Пользователь:', data.user.name)
      console.log('🔑 Токен:', data.token)
      console.log('')
      console.log('💡 Скопируйте этот токен и вставьте в localStorage:')
      console.log('localStorage.setItem("token", "' + data.token + '")')
      console.log('')
      console.log('📋 Или войдите через браузер:')
      console.log('http://localhost:3000/login')
    } else {
      console.log('❌ Ошибка входа:', data.error)
      console.log('💡 Попробуйте создать администратора:')
      console.log('node scripts/create-admin.js')
    }
  } catch (error) {
    console.log('❌ Ошибка:', error.message)
    console.log('💡 Убедитесь, что сервер запущен: npm run dev')
  }
}

loginAdmin()
