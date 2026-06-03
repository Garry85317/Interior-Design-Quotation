import { QuotationItem } from '@/types'

export const calcTotals = (items: QuotationItem[], taxRate: number) => {
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0)
  const tax = Math.round(subtotal * (taxRate / 100))
  return { subtotal, tax, totalAmount: subtotal + tax }
}
