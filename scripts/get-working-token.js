// Получение рабочего токена
async function getWorkingToken() {
  try {
    console.log('🔐 Получаем рабочий токен...')
    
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
      console.log('✅ Токен получен!')
      console.log('')
      console.log('📋 Выполните эти команды в консоли браузера:')
      console.log('')
      console.log('localStorage.setItem("token", "' + data.token + '")')
      console.log('localStorage.setItem("user", \'{"id":"' + data.user.id + '","name":"' + data.user.name + '","email":"' + data.user.email + '","role":"' + data.user.role + '"}\')')
      console.log('')
      console.log('🔄 Затем обновите страницу (F5)')
      console.log('')
      console.log('🎯 Теперь можете создавать товары!')
      
    } else {
      console.log('❌ Ошибка получения токена:', data.error)
    }
  } catch (error) {
    console.log('❌ Ошибка:', error.message)
  }
}

getWorkingToken()
