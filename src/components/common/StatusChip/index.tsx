import { Chip } from '@mui/material'
import { QuotationStatus } from '@/types'
import { QUOTATION_STATUS_LABELS, QUOTATION_STATUS_COLORS } from '@/constants'

interface StatusChipProps {
  status: QuotationStatus
  size?: 'small' | 'medium'
}

const StatusChip = ({ status, size = 'small' }: StatusChipProps) => (
  <Chip
    label={QUOTATION_STATUS_LABELS[status]}
    color={QUOTATION_STATUS_COLORS[status]}
    size={size}
    variant="filled"
  />
)

export default StatusChip
