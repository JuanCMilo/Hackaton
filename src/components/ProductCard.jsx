import { Plus, Star } from 'lucide-react'
import ProductArt from './ProductArt'
import QuantityStepper from './QuantityStepper'
import { cop } from '../utils/format'

const badgeTones = {
  mint: 'bg-mint text-mint-dark',
  pink: 'bg-blush-300 text-wine-deep',
}

export default function ProductCard({ product, quantity = 0, onOpen, onAdd, onSetQuantity }) {
  return (
    <article
      onClick={onOpen}
      className="group cursor-pointer rounded-2xl border border-blush-200 bg-white p-2.5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-20px_rgba(130,71,86,0.4)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-blush-100">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]">
          <ProductArt type={product.art} />
        </div>

        {product.badge && (
          <span
            className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] shadow-sm ${
              badgeTones[product.badgeTone] ?? badgeTones.mint
            }`}
          >
            {product.badgeTone === 'mint' && '✦ '}
            {product.badge}
          </span>
        )}

        <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/85 px-2 py-1 text-[9.5px] font-bold text-wine-deep backdrop-blur-sm">
          <Star size={9} className="fill-[#D9A24A] text-[#D9A24A]" />
          {product.rating}
        </span>
      </div>

      <div className="px-1.5 pb-0.5 pt-3">
        <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
          {product.category}
        </p>
        <h3 className="mt-1 font-display text-[17px] font-medium leading-snug text-wine-deep">
          {product.name}
        </h3>
        <p className="mt-0.5 line-clamp-1 text-[11.5px] text-muted">{product.description}</p>

        <div className="mt-2.5 flex items-end justify-between gap-2">
          <p className="font-display text-[17px] font-semibold leading-none text-wine">
            {cop(product.price)}
            <span className="ml-1 font-sans text-[8.5px] font-semibold uppercase tracking-wider text-muted">
              COP
            </span>
          </p>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onAdd()
              }}
              aria-label={`Agregar ${product.name} al pedido`}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-wine/25 bg-white px-3 text-[11px] font-bold text-wine transition-all hover:border-wine hover:bg-wine hover:text-white active:scale-95"
            >
              <Plus size={12} strokeWidth={2.8} />
              Agregar
            </button>
          ) : (
            <QuantityStepper
              value={quantity}
              tone="mint"
              size="md"
              label={product.shortName}
              onDecrease={() => onSetQuantity(quantity - 1)}
              onIncrease={() => onSetQuantity(quantity + 1)}
            />
          )}
        </div>
      </div>
    </article>
  )
}
