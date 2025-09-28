'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import ImageUpload from '@/components/ImageUpload'
import ProductPreview from '@/components/ProductPreview'
import SupportedDomains from '@/components/SupportedDomains'

export default function AddProduct() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    image: '',
    category: '',
    stock: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [user, setUser] = useState<{ id: string; email: string; name?: string; role: 'USER' | 'ADMIN' } | null>(null)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (!token || !userData) {
      router.push('/login')
      return
    }
    
    const parsedUser = JSON.parse(userData)
    if (parsedUser.role !== 'ADMIN') {
      router.push('/')
      return
    }
    
    setUser(parsedUser)
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    // Очищаем сообщения об ошибках при изменении полей
    if (error) setError('')
    if (success) setSuccess('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    // Валидация
    if (!formData.title.trim()) {
      setError('Название товара обязательно')
      setLoading(false)
      return
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      setError('Цена должна быть больше 0')
      setLoading(false)
      return
    }

    try {
      const token = localStorage.getItem('token')
      
      if (!token) {
        setError('Токен не найден. Пожалуйста, войдите заново.')
        setLoading(false)
        return
      }
      
      
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock) || 0
        })
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess('Товар успешно добавлен!')
        // Очищаем форму
        setFormData({
          title: '',
          description: '',
          price: '',
          image: '',
          category: '',
          stock: ''
        })
        // Перенаправляем через 2 секунды
        setTimeout(() => {
          router.push('/my-products')
        }, 2000)
      } else {
        
        if (response.status === 401) {
          setError('Сессия истекла. Пожалуйста, войдите заново.')
          // Очищаем токен и перенаправляем на логин
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          setTimeout(() => {
            router.push('/login')
          }, 2000)
        } else {
          setError(data.error || 'Ошибка при создании товара')
        }
      }
    } catch (error) {
      setError('Ошибка соединения с сервером')
    } finally {
      setLoading(false)
    }
  }

  const categories = [
    'Электроника',
    'Одежда и обувь', 
    'Книги',
    'Спорт и отдых',
    'Дом и сад',
    'Красота и здоровье',
    'Автомобили',
    'Детские товары',
    'Продукты питания',
    'Другое'
  ]

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Заголовок с информацией о пользователе */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Добавить новый товар</h1>
            <p className="text-gray-600">
              Добро пожаловать, <span className="font-semibold text-blue-600">{user.name || user.email}</span>! 
              Заполните форму ниже для добавления товара в каталог.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Форма */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Название товара */}
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                      Название товара *
                    </label>
                    <input
                      type="text"
                      id="title"
                      name="title"
                      required
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Введите название товара"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    />
                  </div>

                  {/* Описание */}
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                      Описание товара
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Опишите товар подробно..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      {formData.description.length}/500 символов
                    </p>
                  </div>

                  {/* Цена и количество */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                        Цена (₽) *
                      </label>
                      <input
                        type="number"
                        id="price"
                        name="price"
                        required
                        min="0"
                        step="0.01"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="0.00"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-2">
                        Количество на складе
                      </label>
                      <input
                        type="number"
                        id="stock"
                        name="stock"
                        min="0"
                        value={formData.stock}
                        onChange={handleChange}
                        placeholder="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                    </div>
                  </div>

                  {/* Категория */}
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                      Категория
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    >
                      <option value="">Выберите категорию</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Изображение */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Изображение товара
                    </label>
                    <ImageUpload
                      value={formData.image}
                      onChange={(url) => setFormData({ ...formData, image: url })}
                      placeholder="Выберите изображение товара"
                    />
                  </div>

                  {/* Сообщения об ошибках и успехе */}
                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex">
                        <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-red-800">{error}</p>
                      </div>
                    </div>
                  )}

                  {success && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex">
                        <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-green-800">{success}</p>
                      </div>
                    </div>
                  )}

                  {/* Кнопки */}
                  <div className="flex space-x-4 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {loading ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Создание товара...
                        </div>
                      ) : (
                        'Создать товар'
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => router.back()}
                      className="flex-1 bg-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                    >
                      Отмена
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Боковая панель с предварительным просмотром и подсказками */}
            <div className="lg:col-span-1">
              {/* Предварительный просмотр */}
              <ProductPreview
                title={formData.title}
                description={formData.description}
                price={formData.price}
                category={formData.category}
                image={formData.image}
                stock={formData.stock}
              />

              {/* Поддерживаемые домены */}
              <SupportedDomains className="mt-6" />

              {/* Советы */}
              <div className="bg-white rounded-lg shadow-md p-6 mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Советы</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-2">Название товара</h4>
                    <p className="text-sm text-blue-800">
                      Используйте четкое и понятное название. Избегайте слишком длинных названий.
                    </p>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-medium text-green-900 mb-2">Описание</h4>
                    <p className="text-sm text-green-800">
                      Опишите основные характеристики, преимущества и особенности товара.
                    </p>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-medium text-yellow-900 mb-2">Цена</h4>
                    <p className="text-sm text-yellow-800">
                      Укажите конкурентную цену. Учитывайте стоимость доставки и налоги.
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-medium text-purple-900 mb-2">Изображение</h4>
                    <p className="text-sm text-purple-800">
                      Используйте качественные фотографии. Рекомендуется соотношение 4:3.
                    </p>
                  </div>
                </div>
              </div>

              {/* Статистика */}
              <div className="bg-white rounded-lg shadow-md p-6 mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">📊 Статистика</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Всего товаров:</span>
                    <span className="font-semibold">6</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Категорий:</span>
                    <span className="font-semibold">10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Статус:</span>
                    <span className="text-green-600 font-semibold">Активен</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
