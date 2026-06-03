import {
  Box,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import VisibilityIcon from '@mui/icons-material/Visibility'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuotations } from '@/hooks/useQuotations'
import { useDisclosure } from '@/hooks/useDisclosure'
import { QuotationStatus } from '@/types'
import { QUOTATION_STATUS_LABELS } from '@/constants'
import { formatCurrency, formatDate } from '@/utils/formatters'
import PageHeader from '@/components/common/PageHeader'
import SearchBar from '@/components/common/SearchBar'
import EmptyState from '@/components/common/EmptyState'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import StatusChip from '@/components/common/StatusChip'

const QuotationsPage = () => {
  const navigate = useNavigate()
  const {
    filteredQuotations,
    quotations,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    getClientById,
    handleDelete,
  } = useQuotations()

  const deleteModal = useDisclosure()
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const onDeleteClick = (id: string) => {
    setDeleteTarget(id)
    deleteModal.onOpen()
  }

  const onDeleteConfirm = () => {
    if (deleteTarget) handleDelete(deleteTarget)
    setDeleteTarget(null)
    deleteModal.onClose()
  }

  return (
    <Box>
      <PageHeader
        title="報價管理"
        subtitle={`共 ${quotations.length} 筆報價單`}
        actionLabel="新增報價單"
        onAction={() => navigate('/quotations/new')}
      />

      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="搜尋報價單號、標題、客戶"
        />
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel>狀態</InputLabel>
          <Select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as QuotationStatus | '')}
            label="狀態"
          >
            <MenuItem value="">全部</MenuItem>
            {Object.entries(QUOTATION_STATUS_LABELS).map(([k, v]) => (
              <MenuItem key={k} value={k}>
                {v}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {filteredQuotations.length === 0 ? (
        <EmptyState message="尚無報價單" />
      ) : (
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, overflowX: 'auto' }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>報價單號</TableCell>
                <TableCell>標題</TableCell>
                <TableCell>客戶</TableCell>
                <TableCell>報價日期</TableCell>
                <TableCell>有效期限</TableCell>
                <TableCell>總金額</TableCell>
                <TableCell>狀態</TableCell>
                <TableCell align="center">操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredQuotations.map(q => {
                const client = getClientById(q.clientId)
                return (
                  <TableRow key={q.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600} color="primary.main">
                        {q.quotationNumber}
                      </Typography>
                    </TableCell>
                    <TableCell>{q.title}</TableCell>
                    <TableCell>{client?.name ?? '-'}</TableCell>
                    <TableCell>{formatDate(q.date)}</TableCell>
                    <TableCell>{formatDate(q.validUntil)}</TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>
                        {formatCurrency(q.totalAmount)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <StatusChip status={q.status} />
                    </TableCell>
                    <TableCell align="center">
                      <Box className="flex justify-center gap-1">
                        <Tooltip title="查看">
                          <IconButton size="small" onClick={() => navigate(`/quotations/${q.id}`)}>
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="編輯">
                          <IconButton
                            size="small"
                            onClick={() => navigate(`/quotations/${q.id}/edit`)}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="刪除">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => onDeleteClick(q.id)}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <ConfirmDialog
        open={deleteModal.isOpen}
        title="刪除報價單"
        message="確認要刪除此報價單嗎？此操作無法復原。"
        onConfirm={onDeleteConfirm}
        onCancel={deleteModal.onClose}
      />
    </Box>
  )
}

export default QuotationsPage
