import { supabase } from '@/lib/supabase'
import { Client } from '@/types'

const toClient = (row: Record<string, unknown>): Client => ({
  id: row.id as string,
  name: row.name as string,
  contactPerson: (row.contact_person as string) ?? '',
  phone: (row.phone as string) ?? '',
  email: (row.email as string) ?? '',
  address: (row.address as string) ?? '',
  projectName: (row.project_name as string) ?? '',
  projectAddress: (row.project_address as string) ?? '',
  notes: (row.notes as string) ?? '',
  createdAt: (row.created_at as string) ?? '',
  updatedAt: (row.updated_at as string) ?? '',
})

const toRow = (c: Client) => ({
  id: c.id,
  name: c.name,
  contact_person: c.contactPerson,
  phone: c.phone,
  email: c.email,
  address: c.address,
  project_name: c.projectName,
  project_address: c.projectAddress,
  notes: c.notes,
  created_at: c.createdAt,
  updated_at: c.updatedAt,
})

export const clientService = {
  getAll: async (): Promise<Client[]> => {
    const { data, error } = await supabase!.from('clients').select('*').order('created_at')
    if (error) throw error
    return (data ?? []).map(row => toClient(row as Record<string, unknown>))
  },

  create: async (client: Client): Promise<void> => {
    const { error } = await supabase!.from('clients').insert(toRow(client))
    if (error) throw error
  },

  update: async (client: Client): Promise<void> => {
    const { error } = await supabase!.from('clients').update(toRow(client)).eq('id', client.id)
    if (error) throw error
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase!.from('clients').delete().eq('id', id)
    if (error) throw error
  },
}
