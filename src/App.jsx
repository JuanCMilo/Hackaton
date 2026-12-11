import { useEffect, useMemo, useState } from 'react'
import { findProduct, products } from './data/products'
import CatalogView from './views/CatalogView'
import CheckoutView from './views/CheckoutView'
import ProductDetailView from './views/ProductDetailView'
import Toast from './components/Toast'
import { buildWhatsAppUrl } from './utils/whatsapp'

export default function App() {
  const [screen, setScreen] = useState('catalog')
  const [activeProductId, setActiveProductId] = useState(null)
  const [cart, setCart] = useState({})
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todos')
  const [favorites, setFavorites] = useState(['agenda-creative'])
  const [customer, setCustomer] = useState({
    name: '',
    timeSlot: '10:00 AM - 1:00 PM',
    message: '',
  })
  const [paymentMethod, setPaymentMethod] = useState('Nequi')
  const [toast, setToast] = useState(null)

  const cartItems = useMemo(
    () =>
      products
        .filter((product) => (cart[product.id] ?? 0) > 0)
        .map((product) => ({ product, quantity: cart[product.id] })),
    [cart],
  )

  const itemCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  )

  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0),
    [cartItems],
  )

  const activeProduct = findProduct(activeProductId)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [screen, activeProductId])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = (message, action = null) =>
    setToast({ message, action, id: Date.now() })

  const goCatalog = () => setScreen('catalog')

  const openProduct = (id) => {
    setActiveProductId(id)
    setScreen('detail')
  }

  const addToCart = (id, quantity = 1) => {
    setCart((previous) => ({
      ...previous,
      [id]: Math.min(20, (previous[id] ?? 0) + quantity),
    }))
    showToast('Añadido a tu pedido', { label: 'Ver pedido', onClick: () => setScreen('checkout') })
  }

  const setQuantity = (id, quantity) => {
    setCart((previous) => {
      const next = { ...previous }
      if (quantity <= 0) {
        delete next[id]
      } else {
        next[id] = Math.min(20, quantity)
      }
      return next
    })
  }

  const toggleFavorite = (id) => {
    setFavorites((previous) => {
      const isFavorite = previous.includes(id)
      showToast(isFavorite ? 'Quitado de favoritos' : 'Guardado en favoritos')
      return isFavorite ? previous.filter((item) => item !== id) : [...previous, id]
    })
  }

  const shareProduct = async () => {
    if (!activeProduct) return
    const url = `${window.location.origin}${window.location.pathname}`
    try {
      if (navigator.share) {
        await navigator.share({
          title: activeProduct.name,
          text: `Mira este detalle de Creative House: ${activeProduct.name}`,
          url,
        })
        return
      }
      await navigator.clipboard.writeText(`${activeProduct.name} — ${url}`)
      showToast('Enlace copiado al portapapeles')
    } catch (error) {
      if (error?.name !== 'AbortError') {
        showToast('No se pudo compartir este detalle')
      }
    }
  }

  const updateCustomer = (field, value) =>
    setCustomer((previous) => ({ ...previous, [field]: value }))

  const sendToWhatsApp = () => {
    if (cartItems.length === 0) return
    const url = buildWhatsAppUrl(cartItems, customer, paymentMethod, subtotal)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="app-shell grain overflow-x-clip">
      {screen === 'catalog' && (
        <CatalogView
          products={products}
          cart={cart}
          search={search}
          category={category}
          onSearch={setSearch}
          onCategory={setCategory}
          onOpenProduct={openProduct}
          onAdd={addToCart}
          onSetQuantity={setQuantity}
          onOpenCart={() => setScreen('checkout')}
          itemCount={itemCount}
          subtotal={subtotal}
        />
      )}

      {screen === 'detail' && activeProduct && (
        <ProductDetailView
          product={activeProduct}
          cartQuantity={cart[activeProduct.id] ?? 0}
          isFavorite={favorites.includes(activeProduct.id)}
          onBack={goCatalog}
          onToggleFavorite={() => toggleFavorite(activeProduct.id)}
          onShare={shareProduct}
          onAdd={(quantity) => addToCart(activeProduct.id, quantity)}
        />
      )}

      {screen === 'checkout' && (
        <CheckoutView
          cartItems={cartItems}
          itemCount={itemCount}
          subtotal={subtotal}
          customer={customer}
          paymentMethod={paymentMethod}
          onCustomerChange={updateCustomer}
          onPaymentMethod={setPaymentMethod}
          onSetQuantity={setQuantity}
          onBack={goCatalog}
          onGoCatalog={goCatalog}
          onSend={sendToWhatsApp}
        />
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  )
}
