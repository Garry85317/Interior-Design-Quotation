import {
  Box,
  Button,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf'
import TableChartIcon from '@mui/icons-material/TableChart'
import { Quotation, Client } from '@/types'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { exportQuotationToExcel } from '@/utils/exportExcel'
import { exportQuotationToPdf } from '@/utils/exportPdf'
import StatusChip from '@/components/common/StatusChip'

interface QuotationPreviewProps {
  quotation: Quotation
  client: Client | undefined
}

const QuotationPreview = ({ quotation, client }: QuotationPreviewProps) => (
  <Paper
    elevation={0}
    sx={{ p: { xs: 2, sm: 4 }, border: '1px solid', borderColor: 'divider', borderRadius: 3 }}
  >
    {/* Header row */}
    <Box
      sx={{
        display: 'flex',
        alignItems: { sm: 'center' },
        justifyContent: 'space-between',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2,
        mb: 3,
      }}
    >
      <Box>
        <Typography variant="h6" fontWeight={700}>
          報價單
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {quotation.quotationNumber}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
        <StatusChip status={quotation.status} />
        <Button
          size="small"
          startIcon={<TableChartIcon />}
          variant="outlined"
          onClick={() => exportQuotationToExcel(quotation, client)}
        >
          匯出 Excel
        </Button>
        <Button
          size="small"
          startIcon={<PictureAsPdfIcon />}
          variant="outlined"
          color="error"
          onClick={() => exportQuotationToPdf(quotation, client)}
        >
          匯出 PDF
        </Button>
      </Box>
    </Box>

    <Divider sx={{ mb: 3 }} />

    {/* Client + Date info */}
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
        gap: 2,
        mb: 3,
      }}
    >
      <Box>
        <Typography variant="caption" color="text.secondary">
          客戶
        </Typography>
        <Typography variant="body1" fontWeight={600}>
          {client?.name ?? '-'}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {client?.contactPerson}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {client?.projectName}
        </Typography>
      </Box>
      <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
        <Typography variant="caption" color="text.secondary" display="block">
          報價日期
        </Typography>
        <Typography variant="body2" mb={0.5}>
          {formatDate(quotation.date)}
        </Typography>
        <Typography variant="caption" color="text.secondary" display="block">
          有效期限
        </Typography>
        <Typography variant="body2">{formatDate(quotation.validUntil)}</Typography>
      </Box>
    </Box>

    <Typography variant="subtitle1" fontWeight={700} mb={2}>
      {quotation.title}
    </Typography>

    {/* Items table — 水平捲動 */}
    <TableContainer sx={{ mb: 3, overflowX: 'auto' }}>
      <Table size="small" sx={{ minWidth: 560 }}>
        <TableHead>
          <TableRow sx={{ bgcolor: 'primary.main' }}>
            {['類別', '項目說明', '單位', '數量', '單價', '折扣%', '金額'].map(h => (
              <TableCell key={h} sx={{ color: 'white', fontWeight: 600, fontSize: 12 }}>
                {h}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {quotation.items.map(item => (
            <TableRow key={item.id} hover>
              <TableCell sx={{ fontSize: 12 }}>{item.category}</TableCell>
              <TableCell sx={{ fontSize: 12 }}>{item.description}</TableCell>
              <TableCell sx={{ fontSize: 12 }}>{item.unit}</TableCell>
              <TableCell sx={{ fontSize: 12 }}>{item.quantity}</TableCell>
              <TableCell sx={{ fontSize: 12 }}>{formatCurrency(item.unitPrice)}</TableCell>
              <TableCell sx={{ fontSize: 12 }}>{item.discount}%</TableCell>
              <TableCell sx={{ fontSize: 12, fontWeight: 600 }}>
                {formatCurrency(item.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>

    {/* Summary */}
    <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, minWidth: 200 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
          <Typography variant="body2" color="text.secondary">
            小計
          </Typography>
          <Typography variant="body2">{formatCurrency(quotation.subtotal)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
          <Typography variant="body2" color="text.secondary">
            稅金 ({quotation.taxRate}%)
          </Typography>
          <Typography variant="body2">{formatCurrency(quotation.tax)}</Typography>
        </Box>
        <Divider />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
          <Typography variant="subtitle2">總計</Typography>
          <Typography variant="subtitle2" color="primary.main" fontWeight={700}>
            {formatCurrency(quotation.totalAmount)}
          </Typography>
        </Box>
      </Box>
    </Box>

    {quotation.notes && (
      <Box mt={3}>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          備註
        </Typography>
        <Typography variant="body2" whiteSpace="pre-wrap" mt={0.5}>
          {quotation.notes}
        </Typography>
      </Box>
    )}

    {quotation.terms && (
      <Box mt={2}>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          付款條件
        </Typography>
        <Typography variant="body2" whiteSpace="pre-wrap" mt={0.5}>
          {quotation.terms}
        </Typography>
      </Box>
    )}
  </Paper>
)

export default QuotationPreview
