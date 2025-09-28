// Автоматическое исправление токена
// Используем встроенный fetch Node.js 18+

async function autoFixToken() {
  try {
    console.log('🔧 Автоматическое исправление токена...')
    
    // Получаем новый токен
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
      console.log('✅ Новый токен получен!')
      console.log('')
      console.log('📋 Выполните эти команды в консоли браузера:')
      console.log('')
      console.log('localStorage.setItem("token", "' + data.token + '")')
      console.log('localStorage.setItem("user", \'{"id":"' + data.user.id + '","name":"' + data.user.name + '","email":"' + data.user.email + '","role":"' + data.user.role + '"}\')')
      console.log('')
      console.log('🔄 Затем обновите страницу (F5)')
      console.log('')
      console.log('🌐 Или откройте: http://localhost:3000/fix-token.html')
    } else {
      console.log('❌ Ошибка получения токена:', data.error)
    }
  } catch (error) {
    console.log('❌ Ошибка:', error.message)
  }
}

autoFixToken()
