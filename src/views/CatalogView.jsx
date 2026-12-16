import { Flower2, Search, Sparkles, Truck, UserRound, X } from 'lucide-react'
import { categories as defaultCategories } from '../data/products'
import BottomNav from '../components/BottomNav'
import ProductCard from '../components/ProductCard'
import Stepper from '../components/Stepper'

export default function CatalogView({
  products,
  loading = false,
  error = null,
  cart,
  search,
  category,
  onSearch,
  onCategory,
  onOpenProduct,
  onAdd,
  onSetQuantity,
  onOpenCart,
  itemCount,
  subtotal,
}) {
  const normalizedSearch = search.trim().toLowerCase()

  const dynamicCategories =
    products.length > 0
      ? ['Todos', ...new Set(products.map((product) => product.category))]
      : defaultCategories

  const filtered = products.filter((product) => {
    const matchesCategory = category === 'Todos' || product.category === category
    const matchesSearch =
      normalizedSearch.length === 0 ||
      product.name.toLowerCase().includes(normalizedSearch) ||
      product.description.toLowerCase().includes(normalizedSearch) ||
      product.category.toLowerCase().includes(normalizedSearch)
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <header className="sticky top-0 z-30 bg-cream/92 pt-3 backdrop-blur-xl">
        <div className="flex items-center justify-between px-4 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-[14px] bg-wine-deep text-cream shadow-md">
              <Flower2 size={19} strokeWidth={1.7} />
            </div>
            <div>
              <p className="font-display text-[19px] font-medium leading-none text-wine-deep">
                Creative House
              </p>
              <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.22em] text-muted">
                Diseño &amp; Papelería
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Mi perfil"
            className="icon-btn relative"
          >
            <UserRound size={17} />
            <span className="absolute bottom-0.5 right-0.5 h-2 w-2 rounded-full border border-white bg-mint-dark" />
          </button>
        </div>
        <Stepper current={1} />
      </header>

      <main className="animate-fade pb-[190px]">
        <section className="px-5 pt-5">
          <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.17em] text-wine/80">
            <span className="h-px w-5 bg-wine/30" />
            Estudio de Diseño &amp; Papelería ·
          </p>
          <h1 className="mt-2.5 max-w-[330px] font-display text-[30px] font-medium leading-[1.1] tracking-[-0.015em] text-wine-deep text-balance">
            Buenos días, <em className="font-light italic text-wine">¿a quién</em>{' '}
            sorprendemos hoy?
          </h1>
          <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted">
            <Sparkles size={11} className="text-wine/60" />
            Detalles hechos a mano, listos para regalar.
          </p>
        </section>

        <div className="mx-5 mt-5 flex items-center gap-2.5 rounded-full border border-blush-200 bg-white px-4 py-3 shadow-card transition focus-within:border-wine/30 focus-within:ring-4 focus-within:ring-blush-100">
          <Search size={16} className="shrink-0 text-wine/70" />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Busca agendas, posters, detalles…"
            aria-label="Buscar productos"
            className="w-full bg-transparent text-[12.5px] placeholder:text-muted/70 [&::-webkit-search-cancel-button]:hidden"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearch('')}
              aria-label="Limpiar búsqueda"
              className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blush-100 text-wine transition hover:bg-blush-200"
            >
              <X size={11} strokeWidth={2.8} />
            </button>
          )}
        </div>

        <div
          className="no-scrollbar mt-4 flex gap-2 overflow-x-auto px-5 pb-1"
          role="group"
          aria-label="Filtrar por categoría"
        >
          {dynamicCategories.map((item) => {
            const isActive = category === item
            return (
              <button
                key={item}
                type="button"
                onClick={() => onCategory(item)}
                aria-pressed={isActive}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-all active:scale-95 ${
                  isActive
                    ? 'border-wine bg-wine text-white shadow-cta'
                    : 'border-blush-200 bg-white text-muted hover:border-wine/30 hover:text-wine'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>

        <div className="relative mx-5 mt-5 overflow-hidden rounded-2xl border border-white/60 bg-gradient-to-r from-[#F7D5DA] via-[#F0DDE0] to-[#CDECE0] p-3.5">
          <div className="pointer-events-none absolute -right-6 -top-8 h-24 w-24 rounded-full border border-white/50" />
          <div className="pointer-events-none absolute -bottom-10 right-10 h-20 w-20 rounded-full bg-white/20" />
          <div className="relative flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/75 text-wine shadow-sm">
              <Truck size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[11.5px] font-bold leading-tight text-wine-deep">
                Envíos · Diseño personalizado incluido
              </p>
              <p className="mt-0.5 text-[9.5px] font-medium text-wine-deep/65">
                Entregas con fecha y franja horaria a tu medida.
              </p>
            </div>
            <Sparkles size={14} className="ml-auto shrink-0 text-white/90" />
          </div>
        </div>

        {error && (
          <p className="mx-5 mt-3 rounded-xl border border-blush-200 bg-blush-100/80 px-3 py-2 text-[10.5px] font-medium text-wine">
            {error}
          </p>
        )}

        <div className="mt-7 flex items-end justify-between px-5">
          <div>
            <p className="eyebrow">Selección curada</p>
            <h2 className="mt-0.5 font-display text-[21px] font-medium text-wine-deep">
              Detalles que enamoran
            </h2>
          </div>
          <span
            aria-live="polite"
            className="rounded-full bg-blush-100 px-2.5 py-1 text-[9.5px] font-bold text-wine"
          >
            {loading
              ? 'Cargando…'
              : `${filtered.length} ${filtered.length === 1 ? 'diseño' : 'diseños'}`}
          </span>
        </div>

        {loading ? (
          <div className="mt-3.5 space-y-3.5 px-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[118px] animate-pulse rounded-2xl border border-blush-200/70 bg-white/70"
              />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="mt-3.5 space-y-3.5 px-5">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={cart[product.id] ?? 0}
                onOpen={() => onOpenProduct(product.id)}
                onAdd={() => onAdd(product.id, 1)}
                onSetQuantity={(quantity) => onSetQuantity(product.id, quantity)}
              />
            ))}
          </div>
        ) : (
          <div className="mx-5 mt-3.5 rounded-2xl border border-dashed border-blush-300/70 bg-white/70 px-6 py-10 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-blush-100 text-wine">
              <Search size={20} />
            </div>
            <p className="mt-3 font-display text-[17px] text-wine-deep">Sin resultados</p>
            <p className="mx-auto mt-1 max-w-[240px] text-[11.5px] leading-relaxed text-muted">
              No encontramos detalles para “{search}”. Prueba con otra palabra o explora todas
              las categorías.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearch('')
                onCategory('Todos')
              }}
              className="mt-4 rounded-full bg-wine px-4 py-2 text-[11px] font-bold text-white shadow-cta transition hover:bg-wine-deep"
            >
              Ver todo el catálogo
            </button>
          </div>
        )}
      </main>

      <BottomNav
        itemCount={itemCount}
        subtotal={subtotal}
        activeTab="home"
        onHome={() => { }}
        onCart={onOpenCart}
        onContinue={onOpenCart}
      />
    </>
  )
}