// Используем встроенный fetch в Node.js 18+

async function createTestUserAndProducts() {
  console.log('🚀 Создание тестового пользователя и товаров...');
  
  try {
    // Создаем тестового пользователя
    console.log('👤 Создание тестового пользователя...');
    const registerResponse = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Тестовый Пользователь',
        email: 'test@example.com',
        password: 'password123'
      })
    });

    if (registerResponse.ok) {
      console.log('✅ Тестовый пользователь создан');
    } else {
      const error = await registerResponse.json();
      if (error.error.includes('уже существует')) {
        console.log('ℹ️  Пользователь уже существует, продолжаем...');
      } else {
        console.log('❌ Ошибка создания пользователя:', error.error);
        return;
      }
    }

    // Входим в систему
    console.log('🔐 Вход в систему...');
    const loginResponse = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
      })
    });

    if (!loginResponse.ok) {
      console.log('❌ Не удалось войти в систему');
      return;
    }

    const loginData = await loginResponse.json();
    const token = loginData.token;
    console.log('✅ Успешный вход в систему');

    // Тестовые товары
    const testProducts = [
      {
        title: "iPhone 15 Pro",
        description: "Новейший смартфон от Apple с титановым корпусом и чипом A17 Pro. Камера 48 МП с оптическим зумом.",
        price: 99999,
        category: "Электроника",
        stock: 5,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=300&fit=crop"
      },
      {
        title: "MacBook Air M3",
        description: "Ультратонкий ноутбук с чипом M3, 13-дюймовый дисплей Liquid Retina, до 18 часов работы от батареи.",
        price: 129999,
        category: "Электроника",
        stock: 3,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop"
      },
      {
        title: "Nike Air Max 270",
        description: "Кроссовки с максимальной амортизацией и современным дизайном. Идеальны для повседневной носки.",
        price: 12999,
        category: "Одежда",
        stock: 10,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"
      },
      {
        title: "Книга 'Clean Code'",
        description: "Классическая книга Роберта Мартина о написании чистого кода. Обязательна для каждого программиста.",
        price: 2999,
        category: "Книги",
        stock: 15,
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop"
      },
      {
        title: "Велосипед Trek FX 3",
        description: "Гибридный велосипед для города и легких поездок по пересеченной местности. Алюминиевая рама.",
        price: 89999,
        category: "Спорт",
        stock: 2,
        image: "https://picsum.photos/400/300"
      },
      {
        title: "Кофемашина De'Longhi",
        description: "Автоматическая кофемашина с возможностью приготовления эспрессо, капучино и латте. Встроенная кофемолка.",
        price: 45999,
        category: "Дом и сад",
        stock: 4,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop"
      }
    ];

    // Добавляем товары
    console.log('📦 Добавление товаров...');
    for (const product of testProducts) {
      try {
        const response = await fetch('http://localhost:3000/api/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(product)
        });

        if (response.ok) {
          console.log(`✅ Добавлен товар: ${product.title} - ${product.price}₽`);
        } else {
          const error = await response.json();
          console.log(`❌ Ошибка добавления ${product.title}: ${error.error}`);
        }
      } catch (error) {
        console.log(`❌ Ошибка при добавлении ${product.title}:`, error.message);
      }
    }

    console.log('🎉 Готово!');
    console.log('🌐 Откройте http://localhost:3000 чтобы увидеть товары');
    console.log('👤 Войдите как: test@example.com / password123');

  } catch (error) {
    console.log('❌ Ошибка:', error.message);
  }
}

createTestUserAndProducts();
