import { useCallback, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { addVendor, updateVendor, deleteVendor } from '@/store/slices/vendorSlice'
import { Vendor, VendorFormValues } from '@/types'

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
    (values: VendorFormValues) => dispatch(addVendor(values)),
    [dispatch],
  )
  const handleUpdate = useCallback((vendor: Vendor) => dispatch(updateVendor(vendor)), [dispatch])
  const handleDelete = useCallback((id: string) => dispatch(deleteVendor(id)), [dispatch])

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
