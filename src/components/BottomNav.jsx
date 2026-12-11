import { ArrowRight, Home, ShoppingBag } from 'lucide-react'
import { cop, pluralize } from '../utils/format'

export default function BottomNav({
  itemCount,
  subtotal,
  activeTab = 'home',
  onHome,
  onCart,
  onContinue,
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[430px] px-3 pb-2 safe-bottom">
      <div className="pointer-events-auto mb-2 flex items-center gap-3 rounded-2xl border border-blush-200 bg-white/95 p-2 pl-2.5 shadow-float backdrop-blur-xl">
          <div className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blush-100 text-wine">
            <ShoppingBag size={16} />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-wine px-1 text-[8px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
              {itemCount === 0
                ? '0 ítems · Subtotal'
                : `${pluralize(itemCount, 'ítem', 'ítems')} · Subtotal`}
            </p>
            <p className="truncate font-display text-[15px] font-semibold leading-tight text-wine-deep">
              {cop(subtotal)}
              <span className="ml-1 font-sans text-[8.5px] font-semibold text-muted">COP</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onContinue}
            disabled={itemCount === 0}
            className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-wine px-3 text-[11px] font-bold text-white shadow-cta transition-all hover:bg-wine-deep active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continuar al Pedido
            <ArrowRight size={13} strokeWidth={2.6} />
          </button>
        </div>

      <nav className="pointer-events-auto flex items-center gap-1 rounded-2xl border border-blush-200 bg-white/95 p-1.5 shadow-float backdrop-blur-xl">
        <button
          type="button"
          onClick={onHome}
          aria-current={activeTab === 'home' ? 'page' : undefined}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-[11.5px] font-semibold transition-all ${
            activeTab === 'home'
              ? 'bg-blush-100 text-wine-deep'
              : 'text-muted hover:bg-blush-100/60 hover:text-wine'
          }`}
        >
          <Home size={16} strokeWidth={activeTab === 'home' ? 2.4 : 2} />
          Inicio
        </button>

        <button
          type="button"
          onClick={onCart}
          aria-current={activeTab === 'cart' ? 'page' : undefined}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-[11.5px] font-semibold transition-all ${
            activeTab === 'cart'
              ? 'bg-blush-100 text-wine-deep'
              : 'text-muted hover:bg-blush-100/60 hover:text-wine'
          }`}
        >
          <ShoppingBag size={16} strokeWidth={activeTab === 'cart' ? 2.4 : 2} />
          Tu Pedido
          {itemCount > 0 && (
            <span className="grid h-4 min-w-4 place-items-center rounded-full bg-mint px-1 text-[8.5px] font-bold text-mint-dark">
              {itemCount}
            </span>
          )}
        </button>
      </nav>
    </div>
  )
}
