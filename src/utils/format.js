const numberFormatter = new Intl.NumberFormat('es-CO', {
  maximumFractionDigits: 0,
})

/** 85000 -> "85.000" */
export const formatCOP = (value) => numberFormatter.format(Number(value) || 0)

/** 85000 -> "$85.000" */
export const cop = (value) => `$${formatCOP(value)}`

/** 85000 -> "$85.000 COP" */
export const copFull = (value) => `$${formatCOP(value)} COP`

export const pluralize = (count, singular, plural) =>
  `${count} ${count === 1 ? singular : plural}`
