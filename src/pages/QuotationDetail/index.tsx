import { Box, Button, MenuItem, Select, FormControl, InputLabel, Alert } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import EditIcon from '@mui/icons-material/Edit'
import { useNavigate, useParams } from 'react-router-dom'
import { useQuotations } from '@/hooks/useQuotations'
import { QuotationStatus } from '@/types'
import { QUOTATION_STATUS_LABELS } from '@/constants'
import PageHeader from '@/components/common/PageHeader'
import QuotationPreview from '@/components/quotations/QuotationPreview'

const QuotationDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { quotations, getClientById, handleStatusChange } = useQuotations()

  const quotation = quotations.find(q => q.id === id)
  const client = quotation ? getClientById(quotation.clientId) : undefined

  if (!quotation) {
    return <Alert severity="error">找不到此報價單</Alert>
  }

  return (
    <Box>
      <PageHeader
        title={quotation.quotationNumber}
        extra={
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/quotations')}>
              返回列表
            </Button>
            <FormControl size="small" sx={{ minWidth: 130 }}>
              <InputLabel>更改狀態</InputLabel>
              <Select
                value={quotation.status}
                label="更改狀態"
                onChange={e => handleStatusChange(quotation.id, e.target.value as QuotationStatus)}
              >
                {Object.entries(QUOTATION_STATUS_LABELS).map(([k, v]) => (
                  <MenuItem key={k} value={k}>
                    {v}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              startIcon={<EditIcon />}
              variant="contained"
              onClick={() => navigate(`/quotations/${id}/edit`)}
            >
              編輯
            </Button>
          </Box>
        }
      />
      <QuotationPreview quotation={quotation} client={client} />
    </Box>
  )
}

export default QuotationDetailPage
