import { Box, Button, Grid, MenuItem, Select, FormControl, InputLabel } from '@mui/material'
import TableChartIcon from '@mui/icons-material/TableChart'
import { useState } from 'react'
import { useVendors } from '@/hooks/useVendors'
import { useDisclosure } from '@/hooks/useDisclosure'
import { Vendor, VendorFormValues } from '@/types'
import { VENDOR_CATEGORIES } from '@/constants'
import PageHeader from '@/components/common/PageHeader'
import SearchBar from '@/components/common/SearchBar'
import EmptyState from '@/components/common/EmptyState'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import VendorCard from '@/components/vendors/VendorCard'
import VendorForm from '@/components/vendors/VendorForm'
import { exportVendorsToExcel } from '@/utils/exportExcel'

const VendorsPage = () => {
  const {
    vendors,
    filteredVendors,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    handleAdd,
    handleUpdate,
    handleDelete,
  } = useVendors()

  const formModal = useDisclosure()
  const deleteModal = useDisclosure()
  const [editTarget, setEditTarget] = useState<Vendor | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const onEdit = (vendor: Vendor) => {
    setEditTarget(vendor)
    formModal.onOpen()
  }

  const onDeleteClick = (id: string) => {
    setDeleteTarget(id)
    deleteModal.onOpen()
  }

  const onFormClose = () => {
    setEditTarget(null)
    formModal.onClose()
  }

  const onFormSubmit = (values: VendorFormValues, id?: string) => {
    if (id && editTarget) {
      handleUpdate({ ...editTarget, ...values, id })
    } else {
      handleAdd(values)
    }
  }

  const onDeleteConfirm = () => {
    if (deleteTarget) handleDelete(deleteTarget)
    setDeleteTarget(null)
    deleteModal.onClose()
  }

  return (
    <Box>
      <PageHeader
        title="廠商管理"
        subtitle={`共 ${vendors.length} 家廠商`}
        actionLabel="新增廠商"
        onAction={formModal.onOpen}
        extra={
          <Button
            startIcon={<TableChartIcon />}
            variant="outlined"
            onClick={() => exportVendorsToExcel(vendors)}
          >
            匯出 Excel
          </Button>
        }
      />

      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="搜尋廠商名稱、聯絡人、電話"
        />
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>類別</InputLabel>
          <Select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            label="類別"
          >
            <MenuItem value="">全部</MenuItem>
            {VENDOR_CATEGORIES.map(c => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {filteredVendors.length === 0 ? (
        <EmptyState message="尚無廠商資料，請先新增廠商" />
      ) : (
        <Grid container spacing={2}>
          {filteredVendors.map(vendor => (
            <Grid item key={vendor.id} xs={12} sm={6} md={4} lg={3}>
              <VendorCard vendor={vendor} onEdit={onEdit} onDelete={onDeleteClick} />
            </Grid>
          ))}
        </Grid>
      )}

      <VendorForm
        open={formModal.isOpen}
        editTarget={editTarget}
        onClose={onFormClose}
        onSubmit={onFormSubmit}
      />

      <ConfirmDialog
        open={deleteModal.isOpen}
        title="刪除廠商"
        message="確認要刪除此廠商嗎？此操作無法復原。"
        onConfirm={onDeleteConfirm}
        onCancel={deleteModal.onClose}
      />
    </Box>
  )
}

export default VendorsPage
