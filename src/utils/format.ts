const PLURALS = new Intl.PluralRules('ru-RU')

export const formatPrice = (price: number) =>
  `${price.toLocaleString('ru-RU', { maximumFractionDigits: 2 })} ₽`

export const formatProductCount = (count: number) => {
  const form = PLURALS.select(count)

  if (form === 'one') return `${count} товар`
  if (form === 'few') return `${count} товара`

  return `${count} товаров`
}
