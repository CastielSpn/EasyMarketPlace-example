// Тест токена
const { verifyToken } = require('../src/lib/auth.ts')

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjbWZ2dWNieTkwMDAwdmR6a3VhNmszdm0zIiwiZW1haWwiOiJhZG1pbkBtYXJrZXRwbGFjZS5jb20iLCJpYXQiOjE3NTg1OTExMjIsImV4cCI6MTc1OTE5NTkyMn0.PuqJzzPFkTsLCfHwHoGsuxiY3cQKrA4uXO3_vW-ngL0"

console.log('🔍 Тестируем токен...')
console.log('Токен:', token.substring(0, 50) + '...')

const payload = verifyToken(token)

if (payload) {
  console.log('✅ Токен валиден!')
  console.log('👤 Пользователь:', payload.email)
  console.log('🆔 ID:', payload.userId)
  
  // Проверяем время истечения
  const now = Math.floor(Date.now() / 1000)
  const exp = payload.exp
  const timeLeft = exp - now
  
  console.log('⏰ Время истечения:', new Date(exp * 1000))
  console.log('⏰ Осталось секунд:', timeLeft)
  console.log('⏰ Осталось часов:', Math.floor(timeLeft / 3600))
} else {
  console.log('❌ Токен недействителен')
}
