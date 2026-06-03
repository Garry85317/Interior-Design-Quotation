export type QuotationStatus = 'draft' | 'sent' | 'approved' | 'rejected'

export interface QuotationItem {
  id: string
  category: string
  description: string
  unit: string
  quantity: number
  unitPrice: number
  discount: number
  amount: number
}

export interface Quotation {
  id: string
  quotationNumber: string
  clientId: string
  title: string
  date: string
  validUntil: string
  status: QuotationStatus
  items: QuotationItem[]
  subtotal: number
  taxRate: number
  tax: number
  totalAmount: number
  notes: string
  terms: string
  createdAt: string
  updatedAt: string
}

export type QuotationFormValues = Omit<
  Quotation,
  'id' | 'quotationNumber' | 'subtotal' | 'tax' | 'totalAmount' | 'createdAt' | 'updatedAt'
>

export type QuotationItemFormValues = Omit<QuotationItem, 'id' | 'amount'>
