import { Check } from 'lucide-react'

const steps = ['Selección', 'Confirmar']

export default function Stepper({ current = 1 }) {
  return (
    <div
      className="mx-4 mb-2.5 flex items-center gap-1 rounded-full border border-blush-200/80 bg-blush-100/70 p-1"
      aria-label={`Paso ${current} de 3`}
    >
      {steps.map((label, index) => {
        const step = index + 1
        const isActive = current === step
        const isDone = step < current

        return (
          <div
            key={label}
            aria-current={isActive ? 'step' : undefined}
            className={`flex flex-1 items-center justify-center gap-1 rounded-full py-1.5 text-[10px] font-semibold transition-colors duration-300 ${isActive
                ? 'bg-wine text-white shadow-sm'
                : isDone
                  ? 'bg-mint text-mint-dark'
                  : 'text-muted'
              }`}
          >
            <span
              className={`grid h-4 w-4 shrink-0 place-items-center rounded-full text-[8.5px] font-bold ${isActive
                  ? 'bg-white/20 text-white'
                  : isDone
                    ? 'bg-white/60 text-mint-dark'
                    : 'bg-white/70 text-muted'
                }`}
            >
              {isDone ? <Check size={9} strokeWidth={3.2} /> : step}
            </span>
            <span className="truncate">{label}</span>
          </div>
        )
      })}
    </div>
  )
}
