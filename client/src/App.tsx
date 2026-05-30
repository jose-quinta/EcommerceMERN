import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider, CartProvider } from './contexts'
import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/AdminLayout'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CategoriesPage from './pages/CategoriesPage'
import CategoryDetailPage from './pages/CategoryDetailPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import StripeSuccessPage from './pages/StripeSuccessPage'
import StripeCancelPage from './pages/StripeCancelPage'
import OrdersPage from './pages/OrdersPage'
import NotFoundPage from './pages/NotFoundPage'
import DashboardPage from './pages/admin/DashboardPage'
import ProductsAdminPage from './pages/admin/ProductsAdminPage'
import CategoriesAdminPage from './pages/admin/CategoriesAdminPage'
import SubCategoriesAdminPage from './pages/admin/SubCategoriesAdminPage'
import OrdersAdminPage from './pages/admin/OrdersAdminPage'
import UsersAdminPage from './pages/admin/UsersAdminPage'
import RolesAdminPage from './pages/admin/RolesAdminPage'
import PermissionsAdminPage from './pages/admin/PermissionsAdminPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="products" element={<ProductsPage />} />
              <Route path="products/:id" element={<ProductDetailPage />} />
              <Route path="categories" element={<CategoriesPage />} />
              <Route path="categories/:id" element={<CategoryDetailPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="profile" element={
                <ProtectedRoute><ProfilePage /></ProtectedRoute>
              } />
              <Route path="cart" element={
                <ProtectedRoute><CartPage /></ProtectedRoute>
              } />
              <Route path="checkout" element={
                <ProtectedRoute><CheckoutPage /></ProtectedRoute>
              } />
              <Route path="orders" element={
                <ProtectedRoute><OrdersPage /></ProtectedRoute>
              } />
              <Route path="stripe/success" element={<StripeSuccessPage />} />
              <Route path="stripe/cancel" element={<StripeCancelPage />} />
              <Route path="admin" element={
                <AdminRoute><AdminLayout /></AdminRoute>
              }>
                <Route index element={<DashboardPage />} />
                <Route path="products" element={<ProductsAdminPage />} />
                <Route path="categories" element={<CategoriesAdminPage />} />
                <Route path="subcategories" element={<SubCategoriesAdminPage />} />
                <Route path="orders" element={<OrdersAdminPage />} />
                <Route path="users" element={<UsersAdminPage />} />
                <Route path="roles" element={<RolesAdminPage />} />
                <Route path="permissions" element={<PermissionsAdminPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
