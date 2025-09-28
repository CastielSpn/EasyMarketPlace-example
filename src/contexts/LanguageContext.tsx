'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'ru' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isClient: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Переводы
const translations = {
  ru: {
    // Header
    'header.marketplace': 'Маркетплейс',
    'header.home': 'Главная',
    'header.products': 'Товары',
    'header.manage_products': 'Управление товарами',
    'header.quick_add': 'Быстрое добавление',
    'header.orders': 'Заказы',
    'header.profile': 'Профиль',
    'header.login': 'Войти',
    'header.register': 'Регистрация',
    'header.logout': 'Выйти',
    
    // Home page
    'home.title': 'Добро пожаловать в Маркетплейс',
    'home.subtitle': 'Найдите и купите товары от проверенных продавцов',
    'home.search_placeholder': 'Поиск товаров...',
    'home.no_products': 'Товары не найдены',
    'home.loading': 'Загрузка...',
    
    // Products
    'product.price': 'Цена',
    'product.stock': 'В наличии',
    'product.seller': 'Продавец',
    'product.category': 'Категория',
    'product.description': 'Описание',
    'product.add_to_cart': 'Добавить в корзину',
    'product.out_of_stock': 'Нет в наличии',
    'product.quantity': 'Количество',
    'product.active': 'Активен',
    'product.inactive': 'Неактивен',
    
    // Admin
    'admin.add_product': 'Добавить товар',
    'admin.manage_products': 'Управление товарами',
    'admin.select_all': 'Выбрать все товары',
    'admin.clear_selection': 'Очистить выбор',
    'admin.delete_selected': 'Удалить выбранные',
    'admin.deleting': 'Удаление...',
    'admin.select_for_deletion': 'Выбрать для удаления',
    'admin.confirm_delete': 'Вы уверены, что хотите удалить этот товар?',
    'admin.confirm_bulk_delete': 'Вы уверены, что хотите удалить {count} товар(ов)?',
    'admin.select_products': 'Выберите товары для удаления',
    'admin.success_deleted': 'Успешно удалено {count} товар(ов)',
    'admin.error_deleting': 'Ошибка удаления товаров',
    'admin.error_deleting_single': 'Ошибка удаления товара',
    'admin.no_products': 'У вас пока нет товаров',
    'admin.add_first_product': 'Добавить первый товар',
    
    // Add Product
    'add_product.title': 'Добавить новый товар',
    'add_product.welcome': 'Добро пожаловать, {name}! Заполните форму ниже для добавления товара в каталог.',
    'add_product.form.title': 'Информация о товаре',
    'add_product.form.title_label': 'Название товара',
    'add_product.form.title_placeholder': 'Введите название товара',
    'add_product.form.description_label': 'Описание',
    'add_product.form.description_placeholder': 'Опишите товар подробно...',
    'add_product.form.price_label': 'Цена (₽)',
    'add_product.form.price_placeholder': '0.00',
    'add_product.form.stock_label': 'Количество в наличии',
    'add_product.form.stock_placeholder': '0',
    'add_product.form.category_label': 'Категория',
    'add_product.form.category_placeholder': 'Выберите категорию',
    'add_product.form.image_label': 'Изображение товара',
    'add_product.form.image_placeholder': 'Выберите изображение товара',
    'add_product.form.submit': 'Добавить товар',
    'add_product.form.submitting': 'Добавление товара...',
    'add_product.success': 'Товар успешно добавлен!',
    'add_product.error': 'Ошибка добавления товара',
    'add_product.token_error': 'Токен не найден. Пожалуйста, войдите заново.',
    'add_product.session_expired': 'Сессия истекла. Пожалуйста, войдите заново.',
    
    // Auth
    'auth.login': 'Войти',
    'auth.register': 'Регистрация',
    'auth.email': 'Email',
    'auth.password': 'Пароль',
    'auth.name': 'Имя',
    'auth.confirm_password': 'Подтвердите пароль',
    'auth.login_button': 'Войти',
    'auth.register_button': 'Зарегистрироваться',
    'auth.login_success': 'Успешный вход!',
    'auth.register_success': 'Регистрация успешна!',
    'auth.error': 'Ошибка аутентификации',
    'auth.required': 'Все поля обязательны',
    'auth.password_mismatch': 'Пароли не совпадают',
    'auth.invalid_credentials': 'Неверные учетные данные',
    
    // Common
    'common.loading': 'Загрузка...',
    'common.error': 'Ошибка',
    'common.success': 'Успешно',
    'common.cancel': 'Отмена',
    'common.confirm': 'Подтвердить',
    'common.save': 'Сохранить',
    'common.edit': 'Редактировать',
    'common.delete': 'Удалить',
    'common.close': 'Закрыть',
    'common.back': 'Назад',
    'common.next': 'Далее',
    'common.previous': 'Предыдущий',
    'common.search': 'Поиск',
    'common.filter': 'Фильтр',
    'common.sort': 'Сортировка',
    'common.actions': 'Действия',
    'common.status': 'Статус',
    'common.date': 'Дата',
    'common.time': 'Время',
    'common.currency': '₽',
    'common.all_categories': 'Все категории',
    
    // Cart
    'cart.title': 'Корзина',
    'cart.empty': 'Корзина пуста',
    'cart.empty_description': 'Добавьте товары, чтобы оформить заказ',
    'cart.go_shopping': 'Перейти к покупкам',
    'cart.items_in_cart': 'Товары в корзине',
    'cart.quantity': 'Количество',
    'cart.price_per_item': 'за шт.',
    'cart.delivery': 'Доставка',
    'cart.free': 'Бесплатно',
    'cart.total': 'Общая сумма',
    'cart.checkout': 'Оформить заказ',
    'cart.checkout_processing': 'Оформление заказа...',
    'cart.clear_cart': 'Очистить корзину',
    'cart.in_cart': 'В корзине',
    
    // Orders
    'orders.title': 'Мои заказы',
    'orders.empty': 'У вас пока нет заказов',
    'orders.empty_description': 'Оформите первый заказ, чтобы увидеть его здесь',
    'orders.order_number': 'Заказ',
    'orders.status_pending': 'Ожидает подтверждения',
    'orders.status_confirmed': 'Подтвержден',
    'orders.status_shipped': 'Отправлен',
    'orders.status_delivered': 'Доставлен',
    'orders.status_cancelled': 'Отменен',
    'orders.items_in_order': 'Товары в заказе',
    'orders.quantity_short': 'Кол-во',
  },
  en: {
    // Header
    'header.marketplace': 'Marketplace',
    'header.home': 'Home',
    'header.products': 'Products',
    'header.manage_products': 'Manage Products',
    'header.quick_add': 'Quick Add',
    'header.orders': 'Orders',
    'header.profile': 'Profile',
    'header.login': 'Login',
    'header.register': 'Register',
    'header.logout': 'Logout',
    
    // Home page
    'home.title': 'Welcome to Marketplace',
    'home.subtitle': 'Find and buy products from trusted sellers',
    'home.search_placeholder': 'Search products...',
    'home.no_products': 'No products found',
    'home.loading': 'Loading...',
    
    // Products
    'product.price': 'Price',
    'product.stock': 'In stock',
    'product.seller': 'Seller',
    'product.category': 'Category',
    'product.description': 'Description',
    'product.add_to_cart': 'Add to Cart',
    'product.out_of_stock': 'Out of Stock',
    'product.quantity': 'Quantity',
    'product.active': 'Active',
    'product.inactive': 'Inactive',
    
    // Admin
    'admin.add_product': 'Add Product',
    'admin.manage_products': 'Manage Products',
    'admin.select_all': 'Select all products',
    'admin.clear_selection': 'Clear selection',
    'admin.delete_selected': 'Delete selected',
    'admin.deleting': 'Deleting...',
    'admin.select_for_deletion': 'Select for deletion',
    'admin.confirm_delete': 'Are you sure you want to delete this product?',
    'admin.confirm_bulk_delete': 'Are you sure you want to delete {count} product(s)?',
    'admin.select_products': 'Select products for deletion',
    'admin.success_deleted': 'Successfully deleted {count} product(s)',
    'admin.error_deleting': 'Error deleting products',
    'admin.error_deleting_single': 'Error deleting product',
    'admin.no_products': 'You have no products yet',
    'admin.add_first_product': 'Add first product',
    
    // Add Product
    'add_product.title': 'Add New Product',
    'add_product.welcome': 'Welcome, {name}! Fill out the form below to add a product to the catalog.',
    'add_product.form.title': 'Product Information',
    'add_product.form.title_label': 'Product Title',
    'add_product.form.title_placeholder': 'Enter product title',
    'add_product.form.description_label': 'Description',
    'add_product.form.description_placeholder': 'Describe the product in detail...',
    'add_product.form.price_label': 'Price (₽)',
    'add_product.form.price_placeholder': '0.00',
    'add_product.form.stock_label': 'Stock Quantity',
    'add_product.form.stock_placeholder': '0',
    'add_product.form.category_label': 'Category',
    'add_product.form.category_placeholder': 'Select category',
    'add_product.form.image_label': 'Product Image',
    'add_product.form.image_placeholder': 'Choose product image',
    'add_product.form.submit': 'Add Product',
    'add_product.form.submitting': 'Adding product...',
    'add_product.success': 'Product added successfully!',
    'add_product.error': 'Error adding product',
    'add_product.token_error': 'Token not found. Please log in again.',
    'add_product.session_expired': 'Session expired. Please log in again.',
    
    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.name': 'Name',
    'auth.confirm_password': 'Confirm Password',
    'auth.login_button': 'Login',
    'auth.register_button': 'Register',
    'auth.login_success': 'Login successful!',
    'auth.register_success': 'Registration successful!',
    'auth.error': 'Authentication error',
    'auth.required': 'All fields are required',
    'auth.password_mismatch': 'Passwords do not match',
    'auth.invalid_credentials': 'Invalid credentials',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.confirm': 'Confirm',
    'common.save': 'Save',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.close': 'Close',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.sort': 'Sort',
    'common.actions': 'Actions',
    'common.status': 'Status',
    'common.date': 'Date',
    'common.time': 'Time',
    'common.currency': '₽',
    'common.all_categories': 'All Categories',
    
    // Cart
    'cart.title': 'Cart',
    'cart.empty': 'Cart is empty',
    'cart.empty_description': 'Add items to place an order',
    'cart.go_shopping': 'Go Shopping',
    'cart.items_in_cart': 'Items in cart',
    'cart.quantity': 'Quantity',
    'cart.price_per_item': 'per item',
    'cart.delivery': 'Delivery',
    'cart.free': 'Free',
    'cart.total': 'Total',
    'cart.checkout': 'Checkout',
    'cart.checkout_processing': 'Processing order...',
    'cart.clear_cart': 'Clear cart',
    'cart.in_cart': 'In cart',
    
    // Orders
    'orders.title': 'My Orders',
    'orders.empty': 'You have no orders yet',
    'orders.empty_description': 'Place your first order to see it here',
    'orders.order_number': 'Order',
    'orders.status_pending': 'Pending confirmation',
    'orders.status_confirmed': 'Confirmed',
    'orders.status_shipped': 'Shipped',
    'orders.status_delivered': 'Delivered',
    'orders.status_cancelled': 'Cancelled',
    'orders.items_in_order': 'Items in order',
    'orders.quantity_short': 'Qty',
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ru')
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    // Устанавливаем флаг клиентской стороны
    setIsClient(true)
    
    // Загружаем сохраненный язык из localStorage только на клиенте
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('language') as Language
      if (savedLanguage && (savedLanguage === 'ru' || savedLanguage === 'en')) {
        setLanguage(savedLanguage)
      }
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', lang)
    }
  }

  const t = (key: string, params?: Record<string, string | number>): string => {
    let translation = translations[language][key as keyof typeof translations[typeof language]] || key
    
    // Заменяем параметры в строке
    if (params) {
      Object.entries(params).forEach(([paramKey, paramValue]) => {
        translation = translation.replace(`{${paramKey}}`, String(paramValue))
      })
    }
    
    return translation
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, isClient }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
