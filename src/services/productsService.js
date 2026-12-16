import { supabase } from '../lib/supabaseClient'

const mapProductRow = (row) => ({
  id: row.id,
  name: row.name,
  shortName: row.short_name,
  description: row.description,
  longDescription: row.long_description,
  price: Number(row.price),
  category: row.category,
  badge: row.badge,
  badgeTone: row.badge_tone,
  emoji: row.emoji,
  art: row.art,
  rating: Number(row.rating).toFixed(1),
  reviews: Number(row.reviews ?? 0),
  includes: Array.isArray(row.includes) ? row.includes : [],
})

export async function fetchProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  if (error) {
    throw new Error(`Error al cargar productos: ${error.message}`)
  }

  return (data ?? []).map(mapProductRow)
}