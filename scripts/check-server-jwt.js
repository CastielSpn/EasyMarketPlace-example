// Проверка JWT секрета на сервере
const jwt = require('jsonwebtoken')

// Создаем токен с fallback-secret
const payload = {
  userId: 'cmfvucby90000vdzkua6k3vm3',
  email: 'admin@marketplace.com',
  iat: Math.floor(Date.now() / 1000),
  exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60) // 7 дней
}

const token = jwt.sign(payload, 'fallback-secret')
console.log('🔑 Созданный токен:', token)

// Проверяем токен
try {
  const decoded = jwt.verify(token, 'fallback-secret')
  console.log('✅ Токен валиден с fallback-secret')
  console.log('👤 Пользователь:', decoded.email)
} catch (error) {
  console.log('❌ Токен недействителен:', error.message)
}
