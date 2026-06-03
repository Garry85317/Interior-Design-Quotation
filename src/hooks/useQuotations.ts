import { useCallback, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  addQuotation,
  updateQuotation,
  deleteQuotation,
  updateQuotationStatus,
} from '@/store/slices/quotationSlice'
import { Quotation, QuotationStatus } from '@/types'
import { generateId, generateQuotationNumber } from '@/utils/idGenerator'
import { calcTotals } from '@/utils/calculations'
import { isSupabaseEnabled } from '@/lib/supabase'
import { quotationService } from '@/services/quotationService'

type QuotationFormValues = Omit<
  Quotation,
  'id' | 'quotationNumber' | 'subtotal' | 'tax' | 'totalAmount' | 'createdAt' | 'updatedAt'
>

const sync = async (fn: () => Promise<void>) => {
  if (!isSupabaseEnabled) return
  try {
    await fn()
  } catch (e) {
    console.error('[Supabase] quotation sync failed:', e)
  }
}

export const useQuotations = () => {
  const dispatch = useAppDispatch()
  const quotations = useAppSelector(state => state.quotation.quotations)
  const quotationCounter = useAppSelector(state => state.quotation.quotationCounter)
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
    (values: QuotationFormValues) => {
      const { subtotal, tax, totalAmount } = calcTotals(values.items, values.taxRate)
      const now = dayjs().toISOString()
      const counter = quotationCounter + 1
      const newQuotation: Quotation = {
        ...values,
        id: generateId(),
        quotationNumber: generateQuotationNumber(counter),
        subtotal,
        tax,
        totalAmount,
        createdAt: now,
        updatedAt: now,
      }
      dispatch(addQuotation(newQuotation))
      sync(() => quotationService.create(newQuotation))
    },
    [dispatch, quotationCounter],
  )

  const handleUpdate = useCallback(
    (values: Omit<Quotation, 'subtotal' | 'tax' | 'totalAmount'>) => {
      const { subtotal, tax, totalAmount } = calcTotals(values.items, values.taxRate)
      const updated: Quotation = {
        ...values,
        subtotal,
        tax,
        totalAmount,
        updatedAt: dayjs().toISOString(),
      }
      dispatch(updateQuotation(updated))
      sync(() => quotationService.update(updated))
    },
    [dispatch],
  )

  const handleDelete = useCallback(
    (id: string) => {
      dispatch(deleteQuotation(id))
      sync(() => quotationService.delete(id))
    },
    [dispatch],
  )

  const handleStatusChange = useCallback(
    (id: string, status: QuotationStatus) => {
      dispatch(updateQuotationStatus({ id, status }))
      sync(() => quotationService.updateStatus(id, status))
    },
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
