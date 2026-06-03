import { useCallback, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { addVendor, updateVendor, deleteVendor } from '@/store/slices/vendorSlice'
import { Vendor, VendorFormValues } from '@/types'
import { generateId } from '@/utils/idGenerator'
import { isSupabaseEnabled } from '@/lib/supabase'
import { vendorService } from '@/services/vendorService'

const sync = async (fn: () => Promise<void>) => {
  if (!isSupabaseEnabled) return
  try {
    await fn()
  } catch (e) {
    console.error('[Supabase] vendor sync failed:', e)
  }
}

export const useVendors = () => {
  const dispatch = useAppDispatch()
  const vendors = useAppSelector(state => state.vendor.vendors)
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')

  const filteredVendors = useMemo(
    () =>
      vendors.filter(v => {
        const matchSearch =
          !searchQuery ||
          v.name.includes(searchQuery) ||
          v.contactPerson.includes(searchQuery) ||
          v.phone.includes(searchQuery)
        const matchCategory = !categoryFilter || v.category === categoryFilter
        return matchSearch && matchCategory
      }),
    [vendors, searchQuery, categoryFilter],
  )

  const handleAdd = useCallback(
    (values: VendorFormValues) => {
      const now = dayjs().toISOString()
      const newVendor: Vendor = { ...values, id: generateId(), createdAt: now, updatedAt: now }
      dispatch(addVendor(newVendor))
      sync(() => vendorService.create(newVendor))
    },
    [dispatch],
  )

  const handleUpdate = useCallback(
    (vendor: Vendor) => {
      const updated = { ...vendor, updatedAt: dayjs().toISOString() }
      dispatch(updateVendor(updated))
      sync(() => vendorService.update(updated))
    },
    [dispatch],
  )

  const handleDelete = useCallback(
    (id: string) => {
      dispatch(deleteVendor(id))
      sync(() => vendorService.delete(id))
    },
    [dispatch],
  )

  return {
    vendors,
    filteredVendors,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    handleAdd,
    handleUpdate,
    handleDelete,
  }
}
