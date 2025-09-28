// Проверка JWT секрета
const jwt = require('jsonwebtoken')

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjbWZ2dWNieTkwMDAwdmR6a3VhNmszdm0zIiwiZW1haWwiOiJhZG1pbkBtYXJrZXRwbGFjZS5jb20iLCJpYXQiOjE3NTg1OTEyOTksImV4cCI6MTc1OTE5NjA5OX0.wXhqstCc30qhLdHmAnnxk9llmBfj4fvTFezfdxTuf3c"

console.log('🔍 Проверяем JWT секрет...')

// Проверяем с fallback-secret
try {
  const payload1 = jwt.verify(token, 'fallback-secret')
  console.log('✅ Токен валиден с fallback-secret')
  console.log('👤 Пользователь:', payload1.email)
} catch (error) {
  console.log('❌ Токен недействителен с fallback-secret:', error.message)
}

// Проверяем с другим секретом
try {
  const payload2 = jwt.verify(token, 'marketplace-super-secret-key-2025')
  console.log('✅ Токен валиден с marketplace-secret')
  console.log('👤 Пользователь:', payload2.email)
} catch (error) {
  console.log('❌ Токен недействителен с marketplace-secret:', error.message)
}

// Декодируем токен без проверки подписи
const decoded = jwt.decode(token)
console.log('\n📋 Декодированный токен:')
console.log('👤 Пользователь:', decoded.email)
console.log('⏰ Выдан:', new Date(decoded.iat * 1000))
console.log('⏰ Истекает:', new Date(decoded.exp * 1000))
