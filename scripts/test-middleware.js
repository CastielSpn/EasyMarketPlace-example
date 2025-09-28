// Тест middleware
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjbWZ2dWNieTkwMDAwdmR6a3VhNmszdm0zIiwiZW1haWwiOiJhZG1pbkBtYXJrZXRwbGFjZS5jb20iLCJpYXQiOjE3NTg1OTEyOTksImV4cCI6MTc1OTE5NjA5OX0.wXhqstCc30qhLdHmAnnxk9llmBfj4fvTFezfdxTuf3c"

async function testMiddleware() {
  try {
    console.log('🧪 Тестируем middleware...')
    
    // Тест 1: GET запрос (должен проходить без токена)
    console.log('\n📊 Тест 1: GET запрос')
    const getResponse = await fetch('http://localhost:3000/api/products')
    console.log('Статус:', getResponse.status)
    
    // Тест 2: POST запрос без токена (должен возвращать 401)
    console.log('\n📊 Тест 2: POST без токена')
    const postResponse1 = await fetch('http://localhost:3000/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title: 'Test' })
    })
    console.log('Статус:', postResponse1.status)
    const data1 = await postResponse1.json()
    console.log('Ответ:', data1)
    
    // Тест 3: POST запрос с токеном (должен работать)
    console.log('\n📊 Тест 3: POST с токеном')
    const postResponse2 = await fetch('http://localhost:3000/api/products', {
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
    console.log('Статус:', postResponse2.status)
    const data2 = await postResponse2.json()
    console.log('Ответ:', data2)
    
  } catch (error) {
    console.log('❌ Ошибка:', error.message)
  }
}

testMiddleware()
