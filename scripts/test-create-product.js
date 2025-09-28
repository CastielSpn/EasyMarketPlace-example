// Тест создания товара
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjbWZ2dWNieTkwMDAwdmR6a3VhNmszdm0zIiwiZW1haWwiOiJhZG1pbkBtYXJrZXRwbGFjZS5jb20iLCJpYXQiOjE3NTg1OTEyOTksImV4cCI6MTc1OTE5NjA5OX0.wXhqstCc30qhLdHmAnnxk9llmBfj4fvTFezfdxTuf3c"

async function testCreateProduct() {
  try {
    console.log('🧪 Тестируем создание товара...')
    
    const response = await fetch('http://localhost:3000/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        title: 'Тестовый товар',
        description: 'Описание тестового товара',
        price: 1000,
        image: 'https://picsum.photos/300/200',
        category: 'Электроника',
        stock: 10
      })
    })

    console.log('📊 Статус ответа:', response.status)
    console.log('📊 Заголовки:', Object.fromEntries(response.headers.entries()))
    
    const data = await response.json()
    console.log('📊 Данные ответа:', data)

    if (response.ok) {
      console.log('✅ Товар успешно создан!')
    } else {
      console.log('❌ Ошибка создания товара:', data.error)
    }
  } catch (error) {
    console.log('❌ Ошибка запроса:', error.message)
  }
}

testCreateProduct()
