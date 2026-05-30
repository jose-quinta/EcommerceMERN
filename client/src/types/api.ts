// ─── Genéricos ───
export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number
  page: number
  limit: number
}

// ─── Auth ───
export interface LoginInput {
  username: string
  password: string
}

export interface RegisterInput {
  username: string
  password: string
  confirmPassword: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface AuthResponse {
  user: User
  tokens: AuthTokens
}

// ─── User ───
export interface User {
  id: number
  username: string
  roleId?: number
  role?: Role
  tokenVersion: number
  createdAt: string
  updatedAt: string
  deletedAt?: string | null
}

export interface UserCreateInput {
  username: string
  password: string
  roleId?: number
}

export interface UserUpdateInput {
  username?: string
  password?: string
  roleId?: number
}

// ─── Role ───
export interface Role {
  id: number
  name: string
  createdAt: string
  updatedAt: string
}

export interface RoleCreateInput {
  name: string
}

export interface RoleUpdateInput {
  name?: string
}

// ─── Permission ───
export interface Permission {
  id: number
  name: string
  createdAt: string
  updatedAt: string
}

export interface PermissionCreateInput {
  name: string
}

export interface PermissionUpdateInput {
  name?: string
}

// ─── Customer ───
export interface Customer {
  id: number
  userId: number
  name: string
  lastName: string
  phone?: string
  dateBirth?: string
  createdAt: string
  updatedAt: string
}

export interface CustomerCreateInput {
  userId: number
  name: string
  lastName: string
  phone?: string
  dateBirth?: string
}

export interface CustomerUpdateInput {
  name?: string
  lastName?: string
  phone?: string
  dateBirth?: string
}

// ─── Address ───
export interface Address {
  id: number
  customerId: number
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  createdAt: string
  updatedAt: string
}

export interface AddressCreateInput {
  customerId: number
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface AddressUpdateInput {
  street?: string
  city?: string
  state?: string
  zipCode?: string
  country?: string
}

// ─── Category ───
export interface Category {
  id: number
  name: string
  description?: string
  createdAt: string
  updatedAt: string
}

export interface CategoryCreateInput {
  name: string
  description?: string
}

export interface CategoryUpdateInput {
  name?: string
  description?: string
}

// ─── SubCategory ───
export interface SubCategory {
  id: number
  name: string
  description?: string
  categoryId: number
  createdAt: string
  updatedAt: string
}

export interface SubCategoryCreateInput {
  name: string
  description?: string
  categoryId: number
}

export interface SubCategoryUpdateInput {
  name?: string
  description?: string
  categoryId?: number
}

// ─── Product (SubCategoryItem) ───
export type ProductStatus = 'active' | 'inactive' | 'draft'

export interface Product {
  id: number
  name: string
  description?: string
  price: number
  stock: number
  imageUrl?: string
  sku?: string
  status: ProductStatus
  subCategoryId: number
  createdAt: string
  updatedAt: string
}

export interface ProductCreateInput {
  name: string
  description?: string
  price: number
  stock: number
  imageUrl?: string
  sku?: string
  status: ProductStatus
  subCategoryId: number
}

export interface ProductUpdateInput {
  name?: string
  description?: string
  price?: number
  stock?: number
  imageUrl?: string
  sku?: string
  status?: ProductStatus
  subCategoryId?: number
}

// ─── Cart ───
export interface Cart {
  id: number
  customerId: number
  createdAt: string
  updatedAt: string
}

export interface CartCreateInput {
  customerId: number
}

// ─── CartItem ───
export interface CartItem {
  id: number
  cartId: number
  productId: number
  quantity: number
  createdAt: string
  updatedAt: string
}

export interface CartItemCreateInput {
  cartId: number
  productId: number
  quantity: number
}

export interface CartItemUpdateInput {
  quantity: number
}

// ─── Order ───
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface Order {
  id: number
  customerId: number
  orderDate: string
  status: OrderStatus
  totalAmount: number
  createdAt: string
  updatedAt: string
}

export interface OrderCreateInput {
  customerId: number
  orderDate?: string
  status: OrderStatus
  totalAmount: number
}

export interface OrderUpdateInput {
  orderDate?: string
  status?: OrderStatus
  totalAmount?: number
}

// ─── OrderItem ───
export interface OrderItem {
  id: number
  orderId: number
  productId: number
  quantity: number
  price: number
  createdAt: string
  updatedAt: string
}

export interface OrderItemCreateInput {
  orderId: number
  productId: number
  quantity: number
  price: number
}

export interface OrderItemUpdateInput {
  quantity?: number
  price?: number
}

// ─── Payment ───
export type PaymentMethod = 'credit_card' | 'debit_card' | 'cash' | 'bank_transfer' | 'paypal'
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded'

export interface Payment {
  id: number
  orderId: number
  paymentDate: string
  paymentMethod: PaymentMethod
  amount: number
  status: PaymentStatus
  createdAt: string
  updatedAt: string
}

export interface PaymentCreateInput {
  orderId: number
  paymentDate?: string
  paymentMethod: PaymentMethod
  amount: number
  status?: PaymentStatus
}

export interface PaymentUpdateInput {
  paymentDate?: string
  paymentMethod?: PaymentMethod
  amount?: number
  status?: PaymentStatus
}
