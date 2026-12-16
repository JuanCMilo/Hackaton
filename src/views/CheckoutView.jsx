import { useMemo } from 'react'
import {
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  Clock,
  Landmark,
  MessageCircle,
  MessageSquareText,
  PackageOpen,
  Smartphone,
  Sparkles,
  Truck,
  UserRound,
  Wallet,
} from 'lucide-react'
import ProductArt from '../components/ProductArt'
import QuantityStepper from '../components/QuantityStepper'
import Stepper from '../components/Stepper'
import { paymentMethods, timeSlots } from '../data/products'
import { cop, copFull, pluralize } from '../utils/format'
import { buildWhatsAppMessage } from '../utils/whatsapp'

const paymentIcons = {
  Nequi: Smartphone,
  Daviplata: Wallet,
  Bancolombia: Landmark,
}

export default function CheckoutView({
  cartItems,
  itemCount,
  subtotal,
  customer,
  paymentMethod,
  isSubmitting = false,
  onCustomerChange,
  onPaymentMethod,
  onSetQuantity,
  onBack,
  onGoCatalog,
  onSend,
}) {
  const message = useMemo(
    () => buildWhatsAppMessage(cartItems, customer, paymentMethod, subtotal),
    [cartItems, customer, paymentMethod, subtotal],
  )

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-blush-200/70 bg-cream/90 backdrop-blur-xl">
        <div className="flex items-center gap-2 px-3 pb-2 pt-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Volver al catálogo"
            className="icon-btn"
          >
            <ChevronLeft size={19} />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-muted">
              Creative House
            </p>
            <h1 className="font-display text-[17px] font-medium leading-tight text-wine-deep">
              Tu Pedido
            </h1>
          </div>
          <span className="rounded-full bg-blush-100 px-2.5 py-1 text-[9.5px] font-bold text-wine">
            {pluralize(itemCount, 'ítem', 'ítems')}
          </span>
        </div>
        <Stepper current={2} />
      </header>

      <main className="animate-fade space-y-3.5 px-4 pb-[180px] pt-4">
        <section className="section-card">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-[16px] font-medium text-wine-deep">
              Tus Productos Seleccionados
            </h2>
            <span className="shrink-0 rounded-full bg-mint px-2.5 py-1 text-[9.5px] font-bold text-mint-dark">
              {pluralize(itemCount, 'ítem', 'ítems')}
            </span>
          </div>

          {cartItems.length === 0 ? (
            <div className="px-2 py-7 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-blush-100 text-wine">
                <PackageOpen size={20} />
              </div>
              <p className="mt-3 font-display text-[17px] text-wine-deep">Tu pedido está vacío</p>
              <p className="mx-auto mt-1 max-w-[230px] text-[11px] leading-relaxed text-muted">
                Explora nuestros detalles y elige algo especial para esa persona.
              </p>
              <button
                type="button"
                onClick={onGoCatalog}
                className="mt-3.5 rounded-full bg-wine px-4 py-2 text-[11px] font-bold text-white shadow-cta transition hover:bg-wine-deep"
              >
                Explorar catálogo
              </button>
            </div>
          ) : (
            <>
              <ul className="mt-2 divide-y divide-blush-200/70">
                {cartItems.map(({ product, quantity }) => (
                  <li key={product.id} className="flex items-center gap-3 py-3">
                    <div className="h-[52px] w-[52px] shrink-0 overflow-hidden rounded-xl border border-blush-200 bg-blush-100">
                      <ProductArt type={product.art} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 font-display text-[13px] font-medium leading-tight text-wine-deep">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-[10px] text-muted">{cop(product.price)} c/u</p>
                      <p className="mt-0.5 text-[11px] font-bold text-wine">
                        {cop(product.price * quantity)}
                      </p>
                    </div>

                    <QuantityStepper
                      value={quantity}
                      tone="blush"
                      size="md"
                      label={product.shortName}
                      onDecrease={() => onSetQuantity(product.id, quantity - 1)}
                      onIncrease={() => onSetQuantity(product.id, quantity + 1)}
                    />
                  </li>
                ))}
              </ul>

              <div className="mt-1 rounded-xl bg-blush-100 p-3.5">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-wine/70">
                    Subtotal
                  </p>
                  <p className="shrink-0 font-display text-[21px] font-semibold leading-none text-wine">
                    {copFull(subtotal)}
                  </p>
                </div>
                <p className="mt-1.5 flex items-center gap-1.5 text-[10px] text-muted">
                  <Truck size={11} className="shrink-0" />
                  Envío: Calculado según zona en Bogotá
                </p>
              </div>
            </>
          )}
        </section>

        <section className="section-card">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-blush-100 text-wine">
              <Sparkles size={13} />
            </span>
            <h2 className="font-display text-[16px] font-medium text-wine-deep">
              Personalización y Entrega
            </h2>
          </div>

          <div className="mt-3.5 space-y-3">
            <div>
              <label
                htmlFor="customer-name"
                className="mb-1.5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-muted"
              >
                <UserRound size={10.5} />
                Nombre de quien recibe
              </label>
              <input
                id="customer-name"
                type="text"
                value={customer.name}
                onChange={(event) => onCustomerChange('name', event.target.value)}
                placeholder="Valentina Gómez"
                autoComplete="name"
                className="field"
              />
            </div>

            <div>
              <label
                htmlFor="delivery-time"
                className="mb-1.5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-muted"
              >
                <Clock size={10.5} />
                Franja horaria de entrega
              </label>
              <div className="relative">
                <select
                  id="delivery-time"
                  value={customer.timeSlot}
                  onChange={(event) => onCustomerChange('timeSlot', event.target.value)}
                  className="field appearance-none pr-9"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-wine/70"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="dedication-message"
                className="mb-1.5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-muted"
              >
                <MessageSquareText size={10.5} />
                Mensaje para la tarjeta dedicatoria
              </label>
              <textarea
                id="dedication-message"
                value={customer.message}
                onChange={(event) => onCustomerChange('message', event.target.value)}
                rows={2}
                maxLength={200}
                placeholder="¡Feliz cumpleaños, te amo inmenso!"
                className="field resize-none leading-relaxed"
              />
              <p className="mt-1 text-right text-[8.5px] font-medium text-muted">
                {customer.message.length}/200 · Se incluye sin costo
              </p>
            </div>
          </div>
        </section>

        <section className="section-card">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-blush-100 text-wine">
              <Wallet size={13} />
            </span>
            <h2 className="font-display text-[16px] font-medium text-wine-deep">
              Método de Pago Preferido
            </h2>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="Método de pago">
            {paymentMethods.map((method) => {
              const Icon = paymentIcons[method] ?? Wallet
              const isActive = paymentMethod === method

              return (
                <button
                  key={method}
                  type="button"
                  onClick={() => onPaymentMethod(method)}
                  aria-pressed={isActive}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border px-1.5 py-2.5 text-[10.5px] font-semibold transition-all active:scale-[0.97] ${
                    isActive
                      ? 'border-wine/40 bg-blush-300 text-wine-deep shadow-sm'
                      : 'border-blush-200 bg-white text-muted hover:border-wine/25 hover:bg-blush-100/60'
                  }`}
                >
                  <Icon size={16} strokeWidth={isActive ? 2.2 : 1.8} />
                  {method}
                </button>
              )
            })}
          </div>

          <p className="mt-2.5 text-[9.5px] leading-relaxed text-muted">
            Te compartimos los datos de pago por WhatsApp para completar tu compra.
          </p>
        </section>

        <section className="rounded-2xl border border-[#D5EDE2] bg-mint-soft p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-mint-dark">
              <Sparkles size={11} />
              Resumen listo para enviar
            </p>
            <span className="flex items-center gap-1 text-[8.5px] font-semibold text-mint-dark/70">
              <MessageCircle size={10} />
              WhatsApp
            </span>
          </div>

          <div className="relative mt-3 rounded-2xl rounded-bl-md bg-white p-3.5 shadow-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-2 py-0.5 text-[8.5px] font-bold text-mint-dark">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-whatsapp" />
              Plantilla Oficial
            </span>

            {cartItems.length > 0 ? (
              <p className="mt-2.5 whitespace-pre-line break-words text-[10.8px] leading-[1.65] text-ink/80">
                {message}
              </p>
            ) : (
              <p className="mt-2.5 text-[11px] leading-relaxed text-muted">
                ✨ Aún no hay productos en tu pedido. Agrega tus detalles favoritos y aquí verás el
                mensaje exacto que enviarás a WhatsApp.
              </p>
            )}

            <div className="mt-2 flex items-center justify-end gap-1 text-[8px] text-muted">
              <CheckCheck size={11} className="text-[#5DB4E8]" />
              ahora
            </div>
          </div>

          <p className="mt-2.5 text-center text-[8.5px] leading-relaxed text-mint-dark/70">
            Vista previa en vivo · Se actualiza con tu nombre, horario y dedicatoria
          </p>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[430px] border-t border-blush-200/70 bg-cream/95 px-4 pb-3 pt-3 shadow-float backdrop-blur-xl safe-bottom">
        <button
          type="button"
          onClick={onSend}
          disabled={cartItems.length === 0 || isSubmitting}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-whatsapp text-[13.5px] font-bold text-white shadow-whatsapp transition-all hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          <MessageCircle size={18} />
          {isSubmitting ? 'Guardando pedido…' : 'Finalizar Compra en WhatsApp'}
        </button>
        <p className="mt-1.5 text-center text-[9px] font-medium text-muted">
          Se abrirá WhatsApp con tu pedido listo para enviar
        </p>
      </div>
    </>
  )
}