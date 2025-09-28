'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function LanguageSwitcher() {
  const { language, setLanguage, isClient } = useLanguage()

  // Не рендерим на сервере, чтобы избежать гидратации
  if (!isClient) {
    return (
      <div className="flex items-center space-x-2">
        <div className="px-3 py-1 rounded-md text-sm font-medium bg-gray-200 text-gray-700">
          RU
        </div>
        <div className="px-3 py-1 rounded-md text-sm font-medium bg-gray-200 text-gray-700">
          EN
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => setLanguage('ru')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          language === 'ru'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        RU
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          language === 'en'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        EN
      </button>
    </div>
  )
}
