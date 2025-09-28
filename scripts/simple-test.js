// Простой тест
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjbWZ2dWNieTkwMDAwdmR6a3VhNmszdm0zIiwiZW1haWwiOiJhZG1pbkBtYXJrZXRwbGFjZS5jb20iLCJpYXQiOjE3NTg1OTEyOTksImV4cCI6MTc1OTE5NjA5OX0.wXhqstCc30qhLdHmAnnxk9llmBfj4fvTFezfdxTuf3c"

async function simpleTest() {
  try {
    console.log('🧪 Простой тест...')
    
    const response = await fetch('http://localhost:3000/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        title: 'Тест'
      })
    })
    
    console.log('Статус:', response.status)
    const data = await response.json()
    console.log('Ответ:', data)
    
  } catch (error) {
    console.log('❌ Ошибка:', error.message)
  }
}

simpleTest()
