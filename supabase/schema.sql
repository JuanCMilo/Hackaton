-- ==========================================
-- 1. TABLA DE PRODUCTOS
-- ==========================================
create table if not exists public.products (
  id text primary key,
  name text not null,
  short_name text not null,
  description text not null,
  long_description text not null,
  price integer not null check (price >= 0),
  category text not null,
  badge text,
  badge_tone text,
  emoji text not null default '✨',
  art text not null,
  rating numeric(2, 1) not null default 5.0,
  reviews integer not null default 0,
  includes text[] not null default '{}',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ==========================================
-- 2. TABLA DE PEDIDOS
-- ==========================================
create table if not exists public.orders (
  id uuid primary key,
  order_code text not null unique,
  customer_name text not null,
  time_slot text not null,
  dedication_message text,
  payment_method text not null,
  subtotal integer not null check (subtotal >= 0),
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- ==========================================
-- 3. DETALLE DE ÍTEMS POR PEDIDO
-- ==========================================
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text references public.products(id) on delete set null,
  product_name text not null,
  unit_price integer not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0),
  line_total integer generated always as (unit_price * quantity) stored
);

-- ==========================================
-- 4. POLÍTICAS DE SEGURIDAD (RLS)
-- ==========================================
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Public read active products" on public.products;
create policy "Public read active products"
  on public.products for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public insert orders" on public.orders;
create policy "Public insert orders"
  on public.orders for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Public insert order items" on public.order_items;
create policy "Public insert order items"
  on public.order_items for insert
  to anon, authenticated
  with check (true);

-- ==========================================
-- 5. MIGRACIÓN DE TUS PRODUCTOS ACTUALES
-- ==========================================
insert into public.products (
  id, name, short_name, description, long_description, price,
  category, badge, badge_tone, emoji, art, rating, reviews, includes, sort_order
)
values
  (
    'agenda-creative',
    'Agenda Personalizada Creative',
    'Agenda Creative',
    'Tapa dura laminada, 200 páginas, papel 120g',
    'Una agenda hecha para acompañarte todo el año. Encuadernación artesanal, tapa dura laminada mate y papel de 120g que se siente increíble al escribir. Cada ejemplar se personaliza a mano con tu nombre o frase favorita en nuestro estudio de Bogotá.',
    85000,
    'Agendas',
    'Favorito',
    'mint',
    '📓',
    'agenda',
    4.9,
    128,
    array[
      'Tapa dura laminada mate',
      '200 páginas papel ecológico 120g',
      'Planificador mensual y semanal',
      '2 hojas de stickers',
      'Separador de cinta de seda',
      'Caja de regalo rígida'
    ],
    1
  ),
  (
    'poster-botanico',
    'Poster Ilustrado Botánico A3',
    'Poster Botánico',
    'Impresión fine art en papel algodón',
    'Ilustración botánica original impresa en fine art sobre papel de algodón de 300g. Tonos tierra y verdes suaves que llenan de calma cualquier espacio. Formato A3, listo para enmarcar o colgar con pinzas de madera.',
    38000,
    'Posters',
    null,
    null,
    '🖼️',
    'poster',
    4.8,
    96,
    array[
      'Impresión fine art 300g',
      'Papel algodón de archivo',
      'Formato A3 (29,7 × 42 cm)',
      'Tintas pigmentadas resistentes',
      'Borde blanco para enmarcar',
      'Tubo rígido de protección'
    ],
    2
  ),
  (
    'kit-eventos',
    'Kit Papelería para Eventos',
    'Kit para Eventos',
    'Invitaciones, menús y tarjetas personalizadas',
    'Todo lo que necesitas para un evento inolvidable: invitaciones, menús, tarjetas de mesa y agradecimientos, coordinados en una misma paleta. Diseñamos contigo cada detalle y lo imprimimos en papeles texturizados de alta calidad.',
    95000,
    'Eventos',
    null,
    null,
    '🎀',
    'eventos',
    5.0,
    74,
    array[
      '20 invitaciones personalizadas',
      '20 menús y tarjetas de mesa',
      'Sobre con sello de cera',
      'Cinta de seda a juego',
      'Papel texturizado premium',
      'Asesoría de diseño 1:1'
    ],
    3
  ),
  (
    'planner-semanal',
    'Planner Semanal de Escritorio',
    'Planner Semanal',
    '52 hojas desprendibles, diseño minimalista',
    'Cincuenta y dos hojas desprendibles para organizar tu semana sin ruido visual. Diseño minimalista con espacio para prioridades, pendientes y notas. El compañero perfecto para tu escritorio, con base rígida y encolado artesanal.',
    65000,
    'Planners',
    'Nuevo',
    'pink',
    '🗓️',
    'planner',
    4.9,
    53,
    array[
      '52 hojas desprendibles',
      'Diseño semanal minimalista',
      'Base rígida reutilizable',
      'Papel marfil 100g',
      'Espacio para prioridades',
      'Encolado artesanal'
    ],
    4
  ),
  (
    'cuaderno-bocetos',
    'Cuaderno de Bocetos A5',
    'Cuaderno A5',
    'Hojas lisas marfil, encuadernación cosida',
    'Hojas lisas color marfil de 160g y encuadernación cosida a mano que abre completamente en plano. Ideal para bocetos, ideas y journaling. Tamaño A5 para llevarlo a todas partes sin que pese.',
    42000,
    'Agendas',
    null,
    null,
    '✏️',
    'cuaderno',
    4.7,
    41,
    array[
      'Hojas lisas marfil 160g',
      'Encuadernación cosida a mano',
      'Abre completamente en plano',
      'Formato A5 (148 × 210 mm)',
      'Cubierta flexible texturizada',
      'Cinta señaladora incluida'
    ],
    5
  )
on conflict (id) do nothing;