import { WHATSAPP_NUMBER } from '../data/products'
import { formatCOP } from './format'

/**
 * Construye el texto exacto que se envía a WhatsApp.
 * @param {Array<{product: object, quantity: number}>} cart
 * @param {{name: string, timeSlot: string, message: string}} customerData
 * @param {string} paymentMethod
 * @param {number} total
 * @param {string | null} [orderCode]
 */
export const buildWhatsAppMessage = (
  cart,
  customerData,
  paymentMethod,
  total,
  orderCode = null,
) => {
  const itemLines = cart
    .map(
      ({ product, quantity }) =>
        `${product.emoji} ${quantity}x ${product.name} ($${formatCOP(product.price)})`,
    )
    .join('\n')

  const name = customerData.name.trim() || 'Por confirmar'
  const timeSlot = customerData.timeSlot || 'Por confirmar'
  const payment = paymentMethod || 'Por confirmar'
  const dedication = customerData.message.trim() || 'Sin dedicatoria'

  return [
    '✨ ¡Hola Creative House! Quiero confirmar mi pedido:',
    ...(orderCode ? [`🧾 Código de pedido: ${orderCode}`] : []),
    '',
    itemLines,
    '',
    `👤 Para: ${name}`,
    `⏰ Horario: ${timeSlot}`,
    `💳 Pago: ${payment}`,
    `💌 Mensaje: "${dedication}"`,
    '',
    `Total Pedido: $${formatCOP(total)} COP`,
  ].join('\n')
}

/**
 * Genera la URL de WhatsApp con el pedido codificado.
 */
export const buildWhatsAppUrl = (
  cart,
  customerData,
  paymentMethod,
  total,
  orderCode = null,
) => {
  const message = buildWhatsAppMessage(
    cart,
    customerData,
    paymentMethod,
    total,
    orderCode,
  )
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}