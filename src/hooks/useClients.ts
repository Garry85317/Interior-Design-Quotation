import { useCallback, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { addClient, updateClient, deleteClient } from '@/store/slices/clientSlice'
import { Client, ClientFormValues } from '@/types'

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
    (values: ClientFormValues) => dispatch(addClient(values)),
    [dispatch],
  )
  const handleUpdate = useCallback((client: Client) => dispatch(updateClient(client)), [dispatch])
  const handleDelete = useCallback((id: string) => dispatch(deleteClient(id)), [dispatch])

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
