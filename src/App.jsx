import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import ProductModal from './components/ProductModal.jsx'
import Toast from './components/Toast.jsx'
import HomePage from './pages/HomePage.jsx'
import ShopPage from './pages/ShopPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import SurveyPage from './pages/SurveyPage.jsx'

export default function App() {
  const [page, setPage] = useState('home')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [modalProduct, setModalProduct] = useState(null)
  const [toast, setToast] = useState({ message: '', show: false })
  const [filters, setFilters] = useState({ category: 'All', gender: 'All', color: 'All', fabric: 'All', priceMax: 200, search: '' })
  const toastTimer = useRef(null)

  const goPage = (p) => {
    setPage(p)
    window.scrollTo(0, 0)
  }

  const filterCat = (cat) => {
    setFilters(prev => ({ ...prev, category: cat }))
    goPage('shop')
  }

  const showToast = (message) => {
    setToast({ message, show: true })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 2600)
  }

  const addToCart = (product, size) => {
    setCart(prev => {
      const idx = prev.findIndex(i => i.id === product.id && i.size === size)
      if (idx > -1) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 }
        return next
      }
      return [...prev, { ...product, size, qty: 1 }]
    })
    showToast(`${product.name} added to cart!`)
  }

  const quickAdd = (product) => addToCart(product, product.size[0])

  const removeFromCart = (idx) => {
    setCart(prev => prev.filter((_, i) => i !== idx))
  }

  const changeCartSize = (idx, newSize) => {
    setCart(prev => {
      const item = prev[idx]
      const existingIdx = prev.findIndex((i, ii) => ii !== idx && i.id === item.id && i.size === newSize)
      let next = [...prev]
      if (existingIdx > -1) {
        next[existingIdx] = { ...next[existingIdx], qty: next[existingIdx].qty + item.qty }
        next.splice(idx, 1)
      } else {
        next[idx] = { ...item, size: newSize }
      }
      return next
    })
  }

  const goCheckout = () => {
    setCartOpen(false)
    goPage('checkout')
  }

  const handleOrderComplete = () => {
    setCart([])
  }

  return (
    <>
      <Navbar
        page={page}
        goPage={goPage}
        cartCount={cart.reduce((s, i) => s + i.qty, 0)}
        openCart={() => setCartOpen(true)}
      />

      {page === 'home' && (
        <HomePage goPage={goPage} filterCat={filterCat} onOpenProduct={setModalProduct} onQuickAdd={quickAdd} />
      )}
      {page === 'shop' && (
        <ShopPage filters={filters} setFilters={setFilters} onOpenProduct={setModalProduct} onQuickAdd={quickAdd} />
      )}
      {page === 'checkout' && (
        <CheckoutPage cart={cart} onChangeSize={changeCartSize} onOrderComplete={handleOrderComplete} goPage={goPage} />
      )}
      {page === 'survey' && <SurveyPage goPage={goPage} />}

      <CartDrawer
        cart={cart}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onChangeSize={changeCartSize}
        onCheckout={goCheckout}
      />

      <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} onAdd={addToCart} />

      <Toast message={toast.message} show={toast.show} />
    </>
  )
}
