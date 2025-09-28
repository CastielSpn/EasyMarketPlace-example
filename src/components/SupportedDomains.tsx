'use client'

import { SUPPORTED_IMAGE_DOMAINS } from '@/lib/imageUtils'

interface SupportedDomainsProps {
  className?: string
  showTitle?: boolean
}

export default function SupportedDomains({ className = '', showTitle = true }: SupportedDomainsProps) {
  const domainInfo = [
    { domain: 'images.unsplash.com', name: 'Unsplash', description: 'Высококачественные бесплатные фото' },
    { domain: 'imgur.com', name: 'Imgur', description: 'Популярный хостинг изображений' },
    { domain: 'i.imgur.com', name: 'Imgur CDN', description: 'CDN Imgur для быстрой загрузки' },
    { domain: 'cdn.pixabay.com', name: 'Pixabay', description: 'Бесплатные стоковые фотографии' },
    { domain: 'images.pexels.com', name: 'Pexels', description: 'Профессиональные фото' },
    { domain: 'avatars.mds.yandex.net', name: 'Yandex', description: 'Изображения из поиска Yandex' },
    { domain: 'picsum.photos', name: 'Lorem Picsum', description: 'Случайные изображения' }
  ]

  return (
    <div className={`bg-blue-50 border border-blue-200 rounded-lg p-4 ${className}`}>
      {showTitle && (
        <h4 className="font-medium text-blue-900 mb-3 flex items-center">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Поддерживаемые домены для изображений
        </h4>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {domainInfo.map((info) => (
          <div key={info.domain} className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-blue-900 truncate">
                {info.name}
              </p>
              <p className="text-xs text-blue-700 truncate">
                {info.domain}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-3 pt-3 border-t border-blue-200">
        <p className="text-xs text-blue-700">
          💡 <strong>Совет:</strong> Используйте HTTPS ссылки на изображения с этих доменов для лучшей совместимости.
        </p>
      </div>
    </div>
  )
}
