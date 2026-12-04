import { Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import CartPage from './pages/CartPage.jsx'
import CategoriesPage from './pages/CategoriesPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
// import HomePage from './pages/HomePage.jsx'
import LimitedStockPage from './pages/LimitedStockPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'

export default function App() {
  return (
    <div className="overflow-hidden">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/limited-left" element={<LimitedStockPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/product/:productId" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </div>
  )
}
