import { useState } from 'react'
import {
  BadgeCheck,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  Clock,
  Gift,
  Heart,
  Layers,
  PenLine,
  Ribbon,
  Share2,
  ShoppingBag,
  Sparkles,
  Star,
  Sticker,
} from 'lucide-react'
import ProductArt from '../components/ProductArt'
import QuantityStepper from '../components/QuantityStepper'
import { cop } from '../utils/format'

const includeIcons = [BookOpen, Layers, CalendarDays, Sticker, Ribbon, Gift]

export default function ProductDetailView({
  product,
  cartQuantity,
  isFavorite,
  onBack,
  onToggleFavorite,
  onShare,
  onAdd,
}) {
  const [quantity, setQuantity] = useState(1)
  const [slide, setSlide] = useState(0)

  const zoom = [
    'scale(1) translate(0, 0)',
    'scale(1.22) translate(-2%, 3%)',
    'scale(1.12) translate(3%, -4%)',
  ][slide]

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-blush-200/70 bg-cream/90 px-3 py-2.5 backdrop-blur-xl">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver al catálogo"
          className="icon-btn"
        >
          <ChevronLeft size={19} />
        </button>

        <h1 className="font-display text-[16px] font-medium text-wine-deep">Product Detail</h1>

        <div className="flex items-center gap-1.5">
          <button type="button" onClick={onShare} aria-label="Compartir producto" className="icon-btn">
            <Share2 size={15} />
          </button>
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
            aria-pressed={isFavorite}
            className={`icon-btn ${
              isFavorite ? 'border-blush-300 bg-blush-100 text-wine' : ''
            }`}
          >
            <Heart size={15} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </header>

      <main className="animate-fade pb-[190px]">
        <div className="relative mx-4 mt-3 aspect-[4/5] overflow-hidden rounded-[26px] border border-blush-200 bg-blush-100">
          <div
            className="h-full w-full transition-transform duration-700 ease-out"
            style={{ transform: zoom }}
          >
            <ProductArt type={product.art} />
          </div>

          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
            <span className="rounded-full bg-white/90 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.13em] text-wine-deep shadow-sm backdrop-blur-sm">
              ✨ Favorito del estudio
            </span>
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
              aria-pressed={isFavorite}
              className={`grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition active:scale-90 ${
                isFavorite ? 'text-wine' : 'text-wine-deep/60'
              }`}
            >
              <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSlide(index)}
                aria-label={`Ver imagen ${index + 1}`}
                aria-current={slide === index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  slide === index ? 'w-5 bg-wine-deep' : 'w-1.5 bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 px-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blush-200 bg-white px-3 py-1.5 text-[10px] font-semibold text-ink shadow-sm">
            <Star size={11} className="fill-[#D9A24A] text-[#D9A24A]" />
            {product.rating}
            <span className="font-normal text-muted">({product.reviews} reseñas verificadas)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-mint bg-mint/60 px-3 py-1.5 text-[10px] font-bold text-mint-dark">
            <BadgeCheck size={12} />
            Hecho a mano
          </span>
        </div>

        <div className="px-5 pt-4">
          <p className="eyebrow">{product.category}</p>
          <h2 className="mt-1 font-display text-[27px] font-medium leading-[1.15] tracking-[-0.01em] text-wine-deep">
            {product.name}
          </h2>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-[23px] font-semibold text-wine">
              {cop(product.price)}
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
              COP · IVA incluido
            </span>
          </div>
          <p className="mt-3 text-[12.5px] leading-[1.7] text-ink/70">{product.longDescription}</p>
        </div>

        <div className="mx-5 mt-4 flex gap-3 rounded-2xl border border-blush-200 bg-blush-100 p-3.5">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-wine shadow-sm">
            <PenLine size={14} />
          </div>
          <p className="text-[11.5px] leading-relaxed text-wine-deep/85">
            <span className="font-bold">Personalización gratuita. </span>
            Personalizamos la portada con tu nombre o frase favorita sin costo adicional.
          </p>
        </div>

        <section className="px-5 pt-7">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-[19px] font-medium text-wine-deep">
              ¿Qué incluye este detalle?
            </h3>
            <span className="text-[9.5px] font-semibold text-muted">
              {product.includes.length} detalles
            </span>
          </div>

          <ul className="mt-3 space-y-2">
            {product.includes.map((item, index) => {
              const Icon = includeIcons[index % includeIcons.length]
              return (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-blush-200/70 bg-white/70 px-3 py-2.5"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blush-100 text-wine">
                    <Icon size={14} strokeWidth={1.9} />
                  </span>
                  <span className="text-[12px] font-medium text-ink/80">{item}</span>
                </li>
              )
            })}
          </ul>
        </section>

        <div className="mx-5 mt-5 flex items-center justify-center gap-1.5 rounded-full bg-mint-soft px-4 py-2.5 text-center text-[10px] font-semibold text-mint-dark">
          <Sparkles size={12} />
          {cartQuantity > 0
            ? `${cartQuantity} en tu pedido · Listo para regalar`
            : 'Envoltura de regalo incluida en cada pedido'}
        </div>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[430px] border-t border-blush-200/80 bg-cream/95 px-4 pb-3 pt-2.5 shadow-float backdrop-blur-xl safe-bottom">
        <p className="mb-2 flex items-center justify-center gap-1.5 text-[9.5px] font-bold text-mint-dark">
          <Clock size={12} />
          Entrega garantizada con fecha y franja horaria
        </p>

        <div className="flex items-center gap-2">
          <div className="flex h-[52px] items-center rounded-2xl border border-blush-200 bg-white px-1.5 shadow-sm">
            <QuantityStepper
              value={quantity}
              tone="blush"
              size="md"
              label={product.shortName}
              onDecrease={() => setQuantity((value) => Math.max(1, value - 1))}
              onIncrease={() => setQuantity((value) => Math.min(20, value + 1))}
            />
          </div>

          <button
            type="button"
            onClick={() => onAdd(quantity)}
            className="flex h-[52px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl bg-wine-deep px-3 text-[11.5px] font-bold text-white shadow-cta transition-all hover:bg-[#2e1e22] active:scale-[0.99]"
          >
            <ShoppingBag size={15} />
            Añadir al Pedido · {cop(product.price * quantity)} COP
          </button>
        </div>
      </div>
    </>
  )
}
