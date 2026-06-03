import { useCallback, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  addQuotation,
  updateQuotation,
  deleteQuotation,
  updateQuotationStatus,
} from '@/store/slices/quotationSlice'
import { Quotation, QuotationStatus } from '@/types'

export const useQuotations = () => {
  const dispatch = useAppDispatch()
  const quotations = useAppSelector(state => state.quotation.quotations)
  const clients = useAppSelector(state => state.client.clients)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<QuotationStatus | ''>('')

  const filteredQuotations = useMemo(
    () =>
      quotations.filter(q => {
        const client = clients.find(c => c.id === q.clientId)
        const matchSearch =
          !searchQuery ||
          q.quotationNumber.includes(searchQuery) ||
          q.title.includes(searchQuery) ||
          (client?.name ?? '').includes(searchQuery)
        const matchStatus = !statusFilter || q.status === statusFilter
        return matchSearch && matchStatus
      }),
    [quotations, clients, searchQuery, statusFilter],
  )

  const getClientById = useCallback(
    (clientId: string) => clients.find(c => c.id === clientId),
    [clients],
  )

  const handleAdd = useCallback(
    (
      values: Omit<
        Quotation,
        'id' | 'quotationNumber' | 'subtotal' | 'tax' | 'totalAmount' | 'createdAt' | 'updatedAt'
      >,
    ) => dispatch(addQuotation(values)),
    [dispatch],
  )

  const handleUpdate = useCallback(
    (q: Omit<Quotation, 'subtotal' | 'tax' | 'totalAmount'>) => dispatch(updateQuotation(q)),
    [dispatch],
  )

  const handleDelete = useCallback((id: string) => dispatch(deleteQuotation(id)), [dispatch])

  const handleStatusChange = useCallback(
    (id: string, status: QuotationStatus) => dispatch(updateQuotationStatus({ id, status })),
    [dispatch],
  )

  return {
    quotations,
    filteredQuotations,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    getClientById,
    handleAdd,
    handleUpdate,
    handleDelete,
    handleStatusChange,
  }
}
