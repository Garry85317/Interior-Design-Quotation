import {
  IconButton,
  MenuItem,
  Select,
  TableCell,
  TableRow,
  TextField,
  Tooltip,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import { useFormikContext } from 'formik'
import { QuotationItem } from '@/types'
import { QUOTATION_ITEM_CATEGORIES, QUOTATION_UNITS } from '@/constants'

interface QuotationItemRowProps {
  index: number
  item: QuotationItem
  onRemove: () => void
}

const QuotationItemRow = ({ index, item, onRemove }: QuotationItemRowProps) => {
  const { setFieldValue } = useFormikContext()

  const calcAmount = (qty: number, price: number, discount: number) => {
    const discounted = price * (1 - discount / 100)
    return Math.round(qty * discounted)
  }

  const handleChange = (field: string, value: string | number) => {
    setFieldValue(`items[${index}].${field}`, value)
    if (['quantity', 'unitPrice', 'discount'].includes(field)) {
      const qty = field === 'quantity' ? Number(value) : item.quantity
      const price = field === 'unitPrice' ? Number(value) : item.unitPrice
      const disc = field === 'discount' ? Number(value) : item.discount
      setFieldValue(`items[${index}].amount`, calcAmount(qty, price, disc))
    }
  }

  return (
    <TableRow>
      <TableCell sx={{ minWidth: 120 }}>
        <Select
          size="small"
          fullWidth
          value={item.category}
          onChange={e => handleChange('category', e.target.value)}
        >
          {QUOTATION_ITEM_CATEGORIES.map(c => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </Select>
      </TableCell>
      <TableCell sx={{ minWidth: 200 }}>
        <TextField
          size="small"
          fullWidth
          value={item.description}
          onChange={e => handleChange('description', e.target.value)}
          placeholder="項目說明"
        />
      </TableCell>
      <TableCell sx={{ minWidth: 90 }}>
        <Select
          size="small"
          fullWidth
          value={item.unit}
          onChange={e => handleChange('unit', e.target.value)}
        >
          {QUOTATION_UNITS.map(u => (
            <MenuItem key={u} value={u}>
              {u}
            </MenuItem>
          ))}
        </Select>
      </TableCell>
      <TableCell sx={{ minWidth: 90 }}>
        <TextField
          size="small"
          fullWidth
          type="number"
          value={item.quantity}
          onChange={e => handleChange('quantity', e.target.value)}
          inputProps={{ min: 0, step: 0.01 }}
        />
      </TableCell>
      <TableCell sx={{ minWidth: 120 }}>
        <TextField
          size="small"
          fullWidth
          type="number"
          value={item.unitPrice}
          onChange={e => handleChange('unitPrice', e.target.value)}
          inputProps={{ min: 0 }}
        />
      </TableCell>
      <TableCell sx={{ minWidth: 80 }}>
        <TextField
          size="small"
          fullWidth
          type="number"
          value={item.discount}
          onChange={e => handleChange('discount', e.target.value)}
          inputProps={{ min: 0, max: 100 }}
        />
      </TableCell>
      <TableCell sx={{ minWidth: 110, fontWeight: 600 }}>
        {item.amount.toLocaleString('zh-TW')}
      </TableCell>
      <TableCell>
        <Tooltip title="移除">
          <IconButton size="small" color="error" onClick={onRemove}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  )
}

export default QuotationItemRow
