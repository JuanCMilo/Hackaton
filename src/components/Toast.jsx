import { Check } from 'lucide-react'

export default function Toast({ toast, onClose }) {
  if (!toast) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[168px] z-50 mx-auto flex w-full max-w-[430px] justify-center px-5">
      <div
        role="status"
        className="pointer-events-auto flex animate-toast items-center gap-2 rounded-full bg-wine-deep/95 py-2 pl-2.5 pr-4 text-[11.5px] font-semibold text-cream shadow-app backdrop-blur-md"
      >
        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint text-mint-dark">
          <Check size={12} strokeWidth={3} />
        </span>
        <span className="max-w-[210px] truncate">{toast.message}</span>
        {toast.action && (
          <button
            type="button"
            onClick={() => {
              toast.action.onClick?.()
              onClose()
            }}
            className="ml-1 shrink-0 rounded-full bg-white/12 px-2.5 py-1 text-[10.5px] font-bold text-mint underline-offset-2 hover:underline"
          >
            {toast.action.label}
          </button>
        )}
      </div>
    </div>
  )
}
