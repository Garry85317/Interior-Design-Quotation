import { Box, Button, Grid } from '@mui/material'
import TableChartIcon from '@mui/icons-material/TableChart'
import { useState } from 'react'
import { useClients } from '@/hooks/useClients'
import { useDisclosure } from '@/hooks/useDisclosure'
import { Client, ClientFormValues } from '@/types'
import PageHeader from '@/components/common/PageHeader'
import SearchBar from '@/components/common/SearchBar'
import EmptyState from '@/components/common/EmptyState'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import ClientCard from '@/components/clients/ClientCard'
import ClientForm from '@/components/clients/ClientForm'
import { exportClientsToExcel } from '@/utils/exportExcel'

const ClientsPage = () => {
  const {
    clients,
    filteredClients,
    searchQuery,
    setSearchQuery,
    handleAdd,
    handleUpdate,
    handleDelete,
  } = useClients()
  const formModal = useDisclosure()
  const deleteModal = useDisclosure()
  const [editTarget, setEditTarget] = useState<Client | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const onEdit = (client: Client) => {
    setEditTarget(client)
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

  const onFormSubmit = (values: ClientFormValues, id?: string) => {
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
        title="客戶管理"
        subtitle={`共 ${clients.length} 位客戶`}
        actionLabel="新增客戶"
        onAction={formModal.onOpen}
        extra={
          <Button
            startIcon={<TableChartIcon />}
            variant="outlined"
            onClick={() => exportClientsToExcel(clients)}
          >
            匯出 Excel
          </Button>
        }
      />

      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="搜尋客戶名稱、聯絡人、專案名稱"
        />
      </Box>

      {filteredClients.length === 0 ? (
        <EmptyState message="尚無客戶資料，請先新增客戶" />
      ) : (
        <Grid container spacing={2}>
          {filteredClients.map(client => (
            <Grid item key={client.id} xs={12} sm={6} md={4} lg={3}>
              <ClientCard client={client} onEdit={onEdit} onDelete={onDeleteClick} />
            </Grid>
          ))}
        </Grid>
      )}

      <ClientForm
        open={formModal.isOpen}
        editTarget={editTarget}
        onClose={onFormClose}
        onSubmit={onFormSubmit}
      />

      <ConfirmDialog
        open={deleteModal.isOpen}
        title="刪除客戶"
        message="確認要刪除此客戶嗎？此操作無法復原。"
        onConfirm={onDeleteConfirm}
        onCancel={deleteModal.onClose}
      />
    </Box>
  )
}

export default ClientsPage
