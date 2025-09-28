import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import jwt from 'jsonwebtoken'

const prisma = new PrismaClient()

export async function DELETE(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Токен авторизации не предоставлен' },
        { status: 401 }
      )
    }

    const token = authHeader.substring(7)
    let decoded: { userId: string; email: string; [key: string]: any }

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret')
    } catch (error) {
      return NextResponse.json(
        { error: 'Недействительный токен' },
        { status: 401 }
      )
    }

    // Проверяем, что пользователь - администратор
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId }
    })

    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Доступ запрещен. Требуются права администратора' },
        { status: 403 }
      )
    }

    const { productIds } = await request.json()

    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
      return NextResponse.json(
        { error: 'Не предоставлены ID товаров для удаления' },
        { status: 400 }
      )
    }

    // Проверяем, что все товары существуют
    const existingProducts = await prisma.product.findMany({
      where: {
        id: {
          in: productIds
        }
      },
      select: {
        id: true,
        title: true
      }
    })

    if (existingProducts.length !== productIds.length) {
      return NextResponse.json(
        { error: 'Некоторые товары не найдены' },
        { status: 404 }
      )
    }

    // Удаляем товары
    const deleteResult = await prisma.product.deleteMany({
      where: {
        id: {
          in: productIds
        }
      }
    })

    return NextResponse.json({
      message: `Успешно удалено ${deleteResult.count} товар(ов)`,
      deletedCount: deleteResult.count,
      deletedProducts: existingProducts.map(p => ({ id: p.id, title: p.title }))
    })

  } catch (error) {
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
