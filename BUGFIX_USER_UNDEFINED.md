# Исправление ошибки "user is not defined"

## 🐛 **Проблема:**
В компоненте `MyProducts` использовалась переменная `user`, которая не была определена, что вызывало ошибку:
```
Runtime ReferenceError: user is not defined
```

## ✅ **Решение:**

### 1. **Добавлено состояние пользователя:**
```typescript
const [user, setUser] = useState<any>(null)
```

### 2. **Обновлен useEffect для загрузки данных пользователя:**
```typescript
useEffect(() => {
  const token = localStorage.getItem('token')
  const userData = localStorage.getItem('user')
  
  if (!token || !userData) {
    router.push('/login')
    return
  }
  
  const parsedUser = JSON.parse(userData)
  setUser(parsedUser)
  fetchMyProducts()
}, [router])
```

### 3. **Добавлена проверка загрузки пользователя:**
```typescript
if (loading || !user) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    </div>
  )
}
```

## 🎯 **Результат:**
- ✅ Ошибка "user is not defined" исправлена
- ✅ Страница "Мои товары" работает корректно
- ✅ Правильное отображение заголовка для администраторов
- ✅ Корректная проверка прав доступа

## 🔍 **Что было исправлено:**
1. **Инициализация состояния** - добавлен `useState` для `user`
2. **Загрузка данных** - пользователь загружается из localStorage
3. **Проверка загрузки** - компонент ждет загрузки пользователя
4. **Безопасность** - проверка токена и данных пользователя

**Ошибка полностью устранена!** 🎉
