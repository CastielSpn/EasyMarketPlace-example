// Получение свежего токена через API
async function getFreshToken() {
  try {
    console.log('🔐 Получаем свежий токен через API...')
    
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
      console.log('🔑 Токен:', data.token)
      console.log('👤 Пользователь:', data.user.name)
      
      // Тестируем токен сразу
      console.log('\n🧪 Тестируем токен...')
      const testResponse = await fetch('http://localhost:3000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${data.token}`
        },
        body: JSON.stringify({
          title: 'Тестовый товар',
          description: 'Описание',
          price: 1000,
          image: 'https://picsum.photos/300/200',
          category: 'Электроника',
          stock: 10
        })
      })
      
      console.log('📊 Статус теста:', testResponse.status)
      const testData = await testResponse.json()
      console.log('📊 Ответ теста:', testData)
      
      if (testResponse.ok) {
        console.log('🎉 Токен работает!')
      } else {
        console.log('❌ Токен не работает')
      }
      
    } else {
      console.log('❌ Ошибка получения токена:', data.error)
    }
  } catch (error) {
    console.log('❌ Ошибка:', error.message)
  }
}

getFreshToken()
