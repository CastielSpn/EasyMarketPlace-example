'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import { ProductWithUser } from '@/types'

export default function MyProducts() {
  const [products, setProducts] = useState<ProductWithUser[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<{ id: string; email: string; name?: string; role: 'USER' | 'ADMIN' } | null>(null)
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])
  const [bulkDeleteLoading, setBulkDeleteLoading] = useState(false)
  const router = useRouter()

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

  const fetchMyProducts = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/products/my', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setProducts(data.products)
      } else {
        const errorData = await response.json()
        console.error('Ошибка загрузки товаров:', errorData.error)
        if (response.status === 401) {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          router.push('/login')
        }
      }
    } catch (error) {
      console.error('Ошибка сети:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (productId: string) => {
    if (!confirm('Вы уверены, что хотите удалить этот товар?')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        setProducts(products.filter(p => p.id !== productId))
      } else {
        alert('Ошибка удаления товара')
      }
    } catch (error) {
      alert('Ошибка удаления товара')
    }
  }

  const handleSelectProduct = (productId: string) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const handleSelectAll = () => {
    if (selectedProducts.length === products.length) {
      setSelectedProducts([])
    } else {
      setSelectedProducts(products.map(p => p.id))
    }
  }

  const handleBulkDelete = async () => {
    if (selectedProducts.length === 0) {
      alert('Выберите товары для удаления')
      return
    }

    if (!confirm(`Вы уверены, что хотите удалить ${selectedProducts.length} товар(ов)?`)) {
      return
    }

    setBulkDeleteLoading(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/products/bulk-delete', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productIds: selectedProducts })
      })

      if (response.ok) {
        setProducts(products.filter(p => !selectedProducts.includes(p.id)))
        setSelectedProducts([])
        alert(`Успешно удалено ${selectedProducts.length} товар(ов)`)
      } else {
        const data = await response.json()
        alert(`Ошибка удаления: ${data.error || 'Неизвестная ошибка'}`)
      }
    } catch (error) {
      alert('Ошибка удаления товаров')
    } finally {
      setBulkDeleteLoading(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB'
    }).format(price)
  }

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

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {user?.role === 'ADMIN' ? 'Управление товарами' : 'Мои товары'}
          </h1>
          <div className="flex space-x-3">
            {user?.role === 'ADMIN' && selectedProducts.length > 0 && (
              <button
                onClick={handleBulkDelete}
                disabled={bulkDeleteLoading}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {bulkDeleteLoading ? 'Удаление...' : `Удалить выбранные (${selectedProducts.length})`}
              </button>
            )}
            {user?.role === 'ADMIN' && (
              <Link
                href="/add-product"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Добавить товар
              </Link>
            )}
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">У вас пока нет товаров</p>
            <Link
              href="/add-product"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Добавить первый товар
            </Link>
          </div>
        ) : (
          <>
            {user?.role === 'ADMIN' && products.length > 0 && (
              <div className="mb-6 p-4 bg-gray-100 rounded-lg">
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedProducts.length === products.length && products.length > 0}
                      onChange={handleSelectAll}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Выбрать все товары ({selectedProducts.length}/{products.length})
                    </span>
                  </label>
                  {selectedProducts.length > 0 && (
                    <button
                      onClick={() => setSelectedProducts([])}
                      className="text-sm text-gray-500 hover:text-gray-700"
                    >
                      Очистить выбор
                    </button>
                  )}
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
              <div key={product.id} className={`bg-white rounded-lg shadow-md overflow-hidden ${selectedProducts.includes(product.id) ? 'ring-2 ring-blue-500' : ''}`}>
                {user?.role === 'ADMIN' && (
                  <div className="p-2 bg-gray-50 border-b">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.id)}
                        onChange={() => handleSelectProduct(product.id)}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Выбрать для удаления</span>
                    </label>
                  </div>
                )}
                <div className="aspect-w-16 aspect-h-9">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                      <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {product.title}
                  </h3>
                  
                  {product.description && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {product.description}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xl font-bold text-blue-600">
                      {formatPrice(Number(product.price))}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      product.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.isActive ? 'Активен' : 'Неактивен'}
                    </span>
                  </div>
                  
                  <div className="text-sm text-gray-500 mb-4">
                    В наличии: {product.stock}
                    {product.category && (
                      <span className="ml-2 bg-gray-100 px-2 py-1 rounded-full">
                        {product.category}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    <Link
                      href={`/products/${product.id}/edit`}
                      className="flex-1 bg-blue-600 text-white text-center py-2 px-3 rounded text-sm hover:bg-blue-700"
                    >
                      Редактировать
                    </Link>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex-1 bg-red-600 text-white py-2 px-3 rounded text-sm hover:bg-red-700"
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
