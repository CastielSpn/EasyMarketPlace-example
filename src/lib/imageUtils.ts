// Утилиты для работы с изображениями
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024 // 5MB

// Поддерживаемые домены для изображений (соответствуют next.config.js)
export const SUPPORTED_IMAGE_DOMAINS = [
  'images.unsplash.com',
  'picsum.photos',
  'avatars.mds.yandex.net',
  'imgur.com',
  'i.imgur.com',
  'cdn.pixabay.com',
  'images.pexels.com'
]

export function validateImageUrl(url: string): { isValid: boolean; error?: string } {
  try {
    const urlObj = new URL(url)
    
    // Проверяем, что это HTTPS
    if (urlObj.protocol !== 'https:') {
      return {
        isValid: false,
        error: 'Поддерживаются только HTTPS ссылки'
      }
    }
    
    // Проверяем домен
    const hostname = urlObj.hostname
    const isSupported = SUPPORTED_IMAGE_DOMAINS.some(domain => 
      hostname === domain || hostname.endsWith('.' + domain)
    )
    
    if (!isSupported) {
      return {
        isValid: false,
        error: `Домен "${hostname}" не поддерживается. Используйте: ${SUPPORTED_IMAGE_DOMAINS.join(', ')}`
      }
    }
    
    return { isValid: true }
  } catch (error) {
    return {
      isValid: false,
      error: 'Некорректный URL'
    }
  }
}

export function validateImage(file: File): { isValid: boolean; error?: string } {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      isValid: false,
      error: 'Неподдерживаемый формат файла. Разрешены: JPEG, PNG, WebP'
    }
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return {
      isValid: false,
      error: 'Файл слишком большой. Максимальный размер: 5MB'
    }
  }

  return { isValid: true }
}

export function getImagePreview(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target?.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export function generatePlaceholderImage(text: string, width = 300, height = 200): string {
  return `https://picsum.photos/${width}/${height}?text=${encodeURIComponent(text)}`
}
