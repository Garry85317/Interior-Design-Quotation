import { supabase } from '@/lib/supabase'
import { Quotation, QuotationStatus } from '@/types'

const toQuotation = (row: Record<string, unknown>): Quotation => ({
  id: row.id as string,
  quotationNumber: row.quotation_number as string,
  clientId: (row.client_id as string) ?? '',
  title: (row.title as string) ?? '',
  date: (row.date as string) ?? '',
  validUntil: (row.valid_until as string) ?? '',
  status: (row.status as QuotationStatus) ?? 'draft',
  items: (row.items as Quotation['items']) ?? [],
  subtotal: Number(row.subtotal ?? 0),
  taxRate: Number(row.tax_rate ?? 5),
  tax: Number(row.tax ?? 0),
  totalAmount: Number(row.total_amount ?? 0),
  notes: (row.notes as string) ?? '',
  terms: (row.terms as string) ?? '',
  createdAt: (row.created_at as string) ?? '',
  updatedAt: (row.updated_at as string) ?? '',
})

const toRow = (q: Quotation) => ({
  id: q.id,
  quotation_number: q.quotationNumber,
  client_id: q.clientId,
  title: q.title,
  date: q.date,
  valid_until: q.validUntil,
  status: q.status,
  items: q.items,
  subtotal: q.subtotal,
  tax_rate: q.taxRate,
  tax: q.tax,
  total_amount: q.totalAmount,
  notes: q.notes,
  terms: q.terms,
  created_at: q.createdAt,
  updated_at: q.updatedAt,
})

export const quotationService = {
  getAll: async (): Promise<Quotation[]> => {
    const { data, error } = await supabase!.from('quotations').select('*').order('created_at')
    if (error) throw error
    return (data ?? []).map(row => toQuotation(row as Record<string, unknown>))
  },

  create: async (quotation: Quotation): Promise<void> => {
    const { error } = await supabase!.from('quotations').insert(toRow(quotation))
    if (error) throw error
  },

  update: async (quotation: Quotation): Promise<void> => {
    const { error } = await supabase!
      .from('quotations')
      .update(toRow(quotation))
      .eq('id', quotation.id)
    if (error) throw error
  },

  updateStatus: async (id: string, status: QuotationStatus): Promise<void> => {
    const { error } = await supabase!
      .from('quotations')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
    if (error) throw error
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase!.from('quotations').delete().eq('id', id)
    if (error) throw error
  },
}
