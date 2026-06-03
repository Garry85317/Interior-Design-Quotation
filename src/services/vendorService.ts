import { supabase } from '@/lib/supabase'
import { Vendor } from '@/types'

// snake_case (Supabase) ↔ camelCase (TypeScript)
const toVendor = (row: Record<string, unknown>): Vendor => ({
  id: row.id as string,
  name: row.name as string,
  contactPerson: (row.contact_person as string) ?? '',
  phone: (row.phone as string) ?? '',
  email: (row.email as string) ?? '',
  address: (row.address as string) ?? '',
  category: (row.category as string) ?? '',
  taxId: (row.tax_id as string) ?? '',
  notes: (row.notes as string) ?? '',
  createdAt: (row.created_at as string) ?? '',
  updatedAt: (row.updated_at as string) ?? '',
})

const toRow = (v: Vendor) => ({
  id: v.id,
  name: v.name,
  contact_person: v.contactPerson,
  phone: v.phone,
  email: v.email,
  address: v.address,
  category: v.category,
  tax_id: v.taxId,
  notes: v.notes,
  created_at: v.createdAt,
  updated_at: v.updatedAt,
})

export const vendorService = {
  getAll: async (): Promise<Vendor[]> => {
    const { data, error } = await supabase!.from('vendors').select('*').order('created_at')
    if (error) throw error
    return (data ?? []).map(row => toVendor(row as Record<string, unknown>))
  },

  create: async (vendor: Vendor): Promise<void> => {
    const { error } = await supabase!.from('vendors').insert(toRow(vendor))
    if (error) throw error
  },

  update: async (vendor: Vendor): Promise<void> => {
    const { error } = await supabase!.from('vendors').update(toRow(vendor)).eq('id', vendor.id)
    if (error) throw error
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase!.from('vendors').delete().eq('id', id)
    if (error) throw error
  },
}
