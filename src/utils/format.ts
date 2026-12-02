const priceFormatter = new Intl.NumberFormat("nb-NO", {
  style: "currency",
  currency: "NOK",
  maximumFractionDigits: 0,
})

export const formatPrice = (price: number) => {
  return priceFormatter.format(price)
}
