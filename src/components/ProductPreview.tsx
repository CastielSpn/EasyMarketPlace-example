'use client'

import Image from 'next/image'
import { generatePlaceholderImage } from '@/lib/imageUtils'

interface ProductPreviewProps {
  title: string
  description: string
  price: string
  category: string
  image: string
  stock: string
}

export default function ProductPreview({ title, description, price, category, image, stock }: ProductPreviewProps) {
  const formatPrice = (price: string) => {
    if (!price) return '0 ₽'
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB'
    }).format(parseFloat(price))
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">👁️ Предварительный просмотр</h3>
        
        {/* Карточка товара */}
        <div className="border rounded-lg overflow-hidden">
          {/* Изображение */}
          <div className="aspect-w-16 aspect-h-9">
            {image ? (
              <Image
                src={image}
                alt={title || 'Товар'}
                width={300}
                height={200}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = generatePlaceholderImage(title || 'Товар')
                }}
              />
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
          </div>
          
          {/* Информация о товаре */}
          <div className="p-4">
            <h4 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
              {title || 'Название товара'}
            </h4>
            
            {description && (
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {description}
              </p>
            )}
            
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl font-bold text-blue-600">
                {formatPrice(price)}
              </span>
              <span className="text-sm text-gray-500">
                В наличии: {stock || '0'}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>Продавец: Администратор</span>
              {category && (
                <span className="bg-gray-100 px-2 py-1 rounded-full">
                  {category}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Статус заполнения */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center text-sm">
            <div className={`w-3 h-3 rounded-full mr-2 ${title ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <span className={title ? 'text-green-700' : 'text-gray-500'}>
              Название {title ? '✓' : 'не заполнено'}
            </span>
          </div>
          
          <div className="flex items-center text-sm">
            <div className={`w-3 h-3 rounded-full mr-2 ${price ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <span className={price ? 'text-green-700' : 'text-gray-500'}>
              Цена {price ? '✓' : 'не указана'}
            </span>
          </div>
          
          <div className="flex items-center text-sm">
            <div className={`w-3 h-3 rounded-full mr-2 ${image ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <span className={image ? 'text-green-700' : 'text-gray-500'}>
              Изображение {image ? '✓' : 'не добавлено'}
            </span>
          </div>
          
          <div className="flex items-center text-sm">
            <div className={`w-3 h-3 rounded-full mr-2 ${category ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <span className={category ? 'text-green-700' : 'text-gray-500'}>
              Категория {category ? '✓' : 'не выбрана'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
