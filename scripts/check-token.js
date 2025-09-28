const { verifyToken } = require('../src/lib/auth.ts')

// Получаем токен из аргументов командной строки
const token = process.argv[2]

if (!token) {
  console.log('❌ Использование: node scripts/check-token.js <token>')
  process.exit(1)
}

console.log('🔍 Проверяем токен...')
console.log('Токен:', token.substring(0, 20) + '...')

const payload = verifyToken(token)

if (payload) {
  console.log('✅ Токен валиден!')
  console.log('👤 Пользователь:', payload.email)
  console.log('🆔 ID:', payload.userId)
} else {
  console.log('❌ Токен недействителен или истек')
  console.log('💡 Попробуйте войти заново или создать нового администратора')
}
