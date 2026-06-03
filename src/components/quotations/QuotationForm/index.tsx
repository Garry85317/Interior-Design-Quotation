import {
  Box,
  Button,
  Divider,
  Grid,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  FormHelperText,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { FieldArray, Form, Formik, useFormikContext } from 'formik'
import { quotationSchema } from '@/schemas/quotationSchema'
import { Quotation, QuotationItem } from '@/types'
import { useAppSelector } from '@/store/hooks'
import { DEFAULT_TAX_RATE, DEFAULT_TERMS, QUOTATION_ITEM_CATEGORIES } from '@/constants'
import { generateId } from '@/utils/idGenerator'
import { formatCurrency } from '@/utils/formatters'
import QuotationItemRow from '../QuotationItemRow'
import { FormTextField, FormSelectField } from '@/components/common/FormField'
import dayjs from 'dayjs'

const EMPTY_ITEM = (): QuotationItem => ({
  id: generateId(),
  category: QUOTATION_ITEM_CATEGORIES[0],
  description: '',
  unit: '式',
  quantity: 1,
  unitPrice: 0,
  discount: 0,
  amount: 0,
})

type FormValues = Omit<
  Quotation,
  'id' | 'quotationNumber' | 'subtotal' | 'tax' | 'totalAmount' | 'createdAt' | 'updatedAt'
>

const SummaryPanel = () => {
  const { values } = useFormikContext<FormValues>()
  const subtotal = values.items.reduce((s, i) => s + i.amount, 0)
  const tax = Math.round(subtotal * (values.taxRate / 100))
  const total = subtotal + tax

  return (
    <Box className="flex flex-col items-end gap-1 mt-3">
      <Box className="flex gap-8">
        <Typography variant="body2" color="text.secondary">
          小計
        </Typography>
        <Typography variant="body2" fontWeight={600}>
          {formatCurrency(subtotal)}
        </Typography>
      </Box>
      <Box className="flex gap-8">
        <Typography variant="body2" color="text.secondary">
          稅金 ({values.taxRate}%)
        </Typography>
        <Typography variant="body2">{formatCurrency(tax)}</Typography>
      </Box>
      <Divider sx={{ width: 200, my: 0.5 }} />
      <Box className="flex gap-8">
        <Typography variant="subtitle2">總計</Typography>
        <Typography variant="subtitle2" color="primary.main" fontWeight={700}>
          {formatCurrency(total)}
        </Typography>
      </Box>
    </Box>
  )
}

interface QuotationFormProps {
  editTarget?: Quotation | null
  onSubmit: (values: FormValues) => void
  onCancel: () => void
}

const QuotationForm = ({ editTarget, onSubmit, onCancel }: QuotationFormProps) => {
  const clients = useAppSelector(state => state.client.clients)

  const initialValues: FormValues = editTarget
    ? {
        clientId: editTarget.clientId,
        title: editTarget.title,
        date: editTarget.date,
        validUntil: editTarget.validUntil,
        status: editTarget.status,
        items: editTarget.items,
        taxRate: editTarget.taxRate,
        notes: editTarget.notes,
        terms: editTarget.terms,
      }
    : {
        clientId: '',
        title: '',
        date: dayjs().format('YYYY-MM-DD'),
        validUntil: dayjs().add(30, 'day').format('YYYY-MM-DD'),
        status: 'draft',
        items: [EMPTY_ITEM()],
        taxRate: DEFAULT_TAX_RATE,
        notes: '',
        terms: DEFAULT_TERMS,
      }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={quotationSchema}
      enableReinitialize
      onSubmit={values => onSubmit(values)}
    >
      {({ values, errors, touched, handleChange, isSubmitting }) => (
        <Form>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 3 }}
              >
                <Typography variant="subtitle1" fontWeight={700} mb={2}>
                  基本資訊
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <FormControl
                      fullWidth
                      size="small"
                      error={touched.clientId && Boolean(errors.clientId)}
                    >
                      <InputLabel required>客戶</InputLabel>
                      <Select
                        name="clientId"
                        value={values.clientId}
                        onChange={handleChange}
                        label="客戶"
                      >
                        {clients.map(c => (
                          <MenuItem key={c.id} value={c.id}>
                            {c.name} — {c.projectName}
                          </MenuItem>
                        ))}
                      </Select>
                      {touched.clientId && errors.clientId && (
                        <FormHelperText>{errors.clientId}</FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormTextField name="title" label="報價標題" required size="small" />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      name="date"
                      label="報價日期"
                      type="date"
                      size="small"
                      fullWidth
                      value={values.date}
                      onChange={handleChange}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      name="validUntil"
                      label="有效期限"
                      type="date"
                      size="small"
                      fullWidth
                      value={values.validUntil}
                      onChange={handleChange}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormSelectField
                      name="status"
                      label="狀態"
                      size="small"
                      options={[
                        { value: 'draft', label: '草稿' },
                        { value: 'sent', label: '已送出' },
                        { value: 'approved', label: '已核准' },
                        { value: 'rejected', label: '已拒絕' },
                      ]}
                    />
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 3 }}
              >
                <Box className="flex items-center justify-between mb-2">
                  <Typography variant="subtitle1" fontWeight={700}>
                    報價項目
                  </Typography>
                </Box>
                <FieldArray name="items">
                  {({ push, remove }) => (
                    <>
                      <TableContainer>
                        <Table size="small">
                          <TableHead>
                            <TableRow>
                              <TableCell>類別</TableCell>
                              <TableCell>項目說明</TableCell>
                              <TableCell>單位</TableCell>
                              <TableCell>數量</TableCell>
                              <TableCell>單價</TableCell>
                              <TableCell>折扣%</TableCell>
                              <TableCell>金額</TableCell>
                              <TableCell />
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {values.items.map((item, index) => (
                              <QuotationItemRow
                                key={item.id}
                                index={index}
                                item={item}
                                onRemove={() => remove(index)}
                              />
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                      <Button
                        startIcon={<AddIcon />}
                        onClick={() => push(EMPTY_ITEM())}
                        sx={{ mt: 2 }}
                        size="small"
                      >
                        新增項目
                      </Button>
                    </>
                  )}
                </FieldArray>

                <Divider sx={{ my: 2 }} />

                <Grid container spacing={2} alignItems="flex-start">
                  <Grid item xs={12} sm={3}>
                    <TextField
                      name="taxRate"
                      label="稅率 (%)"
                      type="number"
                      size="small"
                      fullWidth
                      value={values.taxRate}
                      onChange={handleChange}
                      inputProps={{ min: 0, max: 100 }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={9}>
                    <SummaryPanel />
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 3 }}
              >
                <Typography variant="subtitle1" fontWeight={700} mb={2}>
                  備註與條款
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <FormTextField name="notes" label="備註" size="small" multiline rows={3} />
                  </Grid>
                  <Grid item xs={12}>
                    <FormTextField name="terms" label="付款條件" size="small" multiline rows={5} />
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            <Grid item xs={12}>
              <Box className="flex justify-end gap-2">
                <Button onClick={onCancel} size="large">
                  取消
                </Button>
                <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
                  {editTarget ? '儲存報價單' : '建立報價單'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Form>
      )}
    </Formik>
  )
}

export default QuotationForm
