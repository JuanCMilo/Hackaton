import { supabase } from '../lib/supabaseClient'

const generateUuid = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const rand = (Math.random() * 16) | 0
    const value = char === 'x' ? rand : (rand & 0x3) | 0x8
    return value.toString(16)
  })
}

export async function createOrder({ cartItems, customer, paymentMethod, subtotal }) {
  const orderId = generateUuid()
  const orderCode = `CH-${orderId.slice(0, 6).toUpperCase()}`

  const { error: orderError } = await supabase.from('orders').insert({
    id: orderId,
    order_code: orderCode,
    customer_name: customer.name.trim() || 'Por confirmar',
    time_slot: customer.timeSlot || 'Por confirmar',
    dedication_message: customer.message.trim() || null,
    payment_method: paymentMethod || 'Por confirmar',
    subtotal,
  })

  if (orderError) {
    throw new Error(`No se pudo registrar el pedido: ${orderError.message}`)
  }

  const itemsPayload = cartItems.map(({ product, quantity }) => ({
    order_id: orderId,
    product_id: product.id,
    product_name: product.name,
    unit_price: product.price,
    quantity,
  }))

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(itemsPayload)

  if (itemsError) {
    throw new Error(`No se pudieron registrar los productos: ${itemsError.message}`)
  }

  return { id: orderId, orderCode }
}