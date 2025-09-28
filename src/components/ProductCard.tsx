'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ProductWithUser } from '@/types'
import { useCart } from '@/contexts/CartContext'
import { useLanguage } from '@/contexts/LanguageContext'

interface ProductCardProps {
  product: ProductWithUser
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, isInCart } = useCart()
  const { t } = useLanguage()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB'
    }).format(price)
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      stock: product.stock
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/products/${product.id}`}>
        <div className="aspect-w-16 aspect-h-9">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.title}
              width={300}
              height={200}
              className="w-full h-48 object-cover"
              onError={(e) => {
                // Fallback к placeholder изображению при ошибке загрузки
                const target = e.target as HTMLImageElement
                target.src = `https://via.placeholder.com/300x200/cccccc/666666?text=${encodeURIComponent(product.title)}`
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
        
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {product.title}
          </h3>
          
          {product.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {product.description}
            </p>
          )}
          
          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl font-bold text-blue-600">
              {formatPrice(Number(product.price))}
            </span>
            <span className="text-sm text-gray-500">
              В наличии: {product.stock}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <span>Продавец: {product.user.name || product.user.email}</span>
            {product.category && (
              <span className="bg-gray-100 px-2 py-1 rounded-full">
                {product.category}
              </span>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || isInCart(product.id)}
            className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
              product.stock === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : isInCart(product.id)
                ? 'bg-green-600 text-white cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {product.stock === 0
              ? t('product.out_of_stock')
              : isInCart(product.id)
              ? 'В корзине'
              : t('product.add_to_cart')
            }
          </button>
        </div>
      </Link>
    </div>
  )
}
