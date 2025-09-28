// Тест с кастомным токеном
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjbWZ2dWNieTkwMDAwdmR6a3VhNmszdm0zIiwiZW1haWwiOiJhZG1pbkBtYXJrZXRwbGFjZS5jb20iLCJpYXQiOjE3NTg1OTE0ODIsImV4cCI6MTc1OTE5NjI4Mn0.assC0Ec_-gv7AbG6i3ilKyAikOnoB6cjO5GIkQLmqnc"

async function testCustomToken() {
  try {
    console.log('🧪 Тестируем кастомный токен...')
    
    const response = await fetch('http://localhost:3000/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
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
    
    console.log('📊 Статус:', response.status)
    const data = await response.json()
    console.log('📊 Ответ:', data)
    
    if (response.ok) {
      console.log('🎉 Товар создан успешно!')
    } else {
      console.log('❌ Ошибка:', data.error)
    }
    
  } catch (error) {
    console.log('❌ Ошибка:', error.message)
  }
}

testCustomToken()
