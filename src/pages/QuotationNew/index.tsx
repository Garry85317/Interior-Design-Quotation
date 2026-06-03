import { Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useQuotations } from '@/hooks/useQuotations'
import { Quotation } from '@/types'
import PageHeader from '@/components/common/PageHeader'
import QuotationForm from '@/components/quotations/QuotationForm'

type FormValues = Omit<
  Quotation,
  'id' | 'quotationNumber' | 'subtotal' | 'tax' | 'totalAmount' | 'createdAt' | 'updatedAt'
>

const QuotationNewPage = () => {
  const navigate = useNavigate()
  const { handleAdd } = useQuotations()

  const onSubmit = (values: FormValues) => {
    handleAdd(values)
    navigate('/quotations')
  }

  return (
    <Box>
      <PageHeader title="新增報價單" />
      <QuotationForm onSubmit={onSubmit} onCancel={() => navigate('/quotations')} />
    </Box>
  )
}

export default QuotationNewPage
