import { Minus, Plus } from 'lucide-react'

const tones = {
  mint: 'bg-mint text-mint-dark',
  blush: 'bg-blush-100 text-wine',
  outline: 'border border-blush-200 bg-white text-wine',
}

const sizes = {
  sm: { wrap: 'h-7 px-0.5', btn: 'h-6 w-6', text: 'min-w-[18px] text-[11px]' },
  md: { wrap: 'h-8 px-1', btn: 'h-6 w-6', text: 'min-w-[20px] text-[12px]' },
}

export default function QuantityStepper({
  value,
  onDecrease,
  onIncrease,
  tone = 'mint',
  size = 'md',
  label = 'cantidad',
}) {
  const s = sizes[size] ?? sizes.md

  return (
    <div
      onClick={(event) => event.stopPropagation()}
      className={`inline-flex shrink-0 items-center rounded-full ${s.wrap} ${tones[tone] ?? tones.mint}`}
      role="group"
      aria-label={`Controles de ${label}`}
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onDecrease?.()
        }}
        aria-label={`Quitar una unidad de ${label}`}
        className={`grid place-items-center rounded-full transition hover:bg-black/5 active:scale-90 ${s.btn}`}
      >
        <Minus size={13} strokeWidth={2.6} />
      </button>
      <span
        aria-live="polite"
        className={`text-center font-bold tabular-nums ${s.text}`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onIncrease?.()
        }}
        aria-label={`Añadir una unidad de ${label}`}
        className={`grid place-items-center rounded-full transition hover:bg-black/5 active:scale-90 ${s.btn}`}
      >
        <Plus size={13} strokeWidth={2.6} />
      </button>
    </div>
  )
}
