import { User, Product, Order, OrderItem, Role, OrderStatus } from '@prisma/client'

export type UserWithProducts = User & {
  products: Product[]
}

export type ProductWithUser = Product & {
  user: User
}

export type OrderWithItems = Order & {
  orderItems: (OrderItem & {
    product: Product
  })[]
}

export type CreateProductData = {
  title: string
  description?: string
  price: number
  image?: string
  category?: string
  stock?: number
}

export type UpdateProductData = Partial<CreateProductData> & {
  isActive?: boolean
}

export type CreateOrderData = {
  items: {
    productId: string
    quantity: number
    price: number
  }[]
}

export { Role, OrderStatus }
