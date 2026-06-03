import { useCallback, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { addClient, updateClient, deleteClient } from '@/store/slices/clientSlice'
import { Client, ClientFormValues } from '@/types'
import { generateId } from '@/utils/idGenerator'
import { isSupabaseEnabled } from '@/lib/supabase'
import { clientService } from '@/services/clientService'

const sync = async (fn: () => Promise<void>) => {
  if (!isSupabaseEnabled) return
  try {
    await fn()
  } catch (e) {
    console.error('[Supabase] client sync failed:', e)
  }
}

export const useClients = () => {
  const dispatch = useAppDispatch()
  const clients = useAppSelector(state => state.client.clients)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredClients = useMemo(
    () =>
      clients.filter(c => {
        if (!searchQuery) return true
        return (
          c.name.includes(searchQuery) ||
          c.contactPerson.includes(searchQuery) ||
          c.projectName.includes(searchQuery) ||
          c.phone.includes(searchQuery)
        )
      }),
    [clients, searchQuery],
  )

  const handleAdd = useCallback(
    (values: ClientFormValues) => {
      const now = dayjs().toISOString()
      const newClient: Client = { ...values, id: generateId(), createdAt: now, updatedAt: now }
      dispatch(addClient(newClient))
      sync(() => clientService.create(newClient))
    },
    [dispatch],
  )

  const handleUpdate = useCallback(
    (client: Client) => {
      const updated = { ...client, updatedAt: dayjs().toISOString() }
      dispatch(updateClient(updated))
      sync(() => clientService.update(updated))
    },
    [dispatch],
  )

  const handleDelete = useCallback(
    (id: string) => {
      dispatch(deleteClient(id))
      sync(() => clientService.delete(id))
    },
    [dispatch],
  )

  return {
    clients,
    filteredClients,
    searchQuery,
    setSearchQuery,
    handleAdd,
    handleUpdate,
    handleDelete,
  }
}
