import { Box, Alert } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { useQuotations } from '@/hooks/useQuotations'
import { Quotation } from '@/types'
import PageHeader from '@/components/common/PageHeader'
import QuotationForm from '@/components/quotations/QuotationForm'

type FormValues = Omit<
  Quotation,
  'id' | 'quotationNumber' | 'subtotal' | 'tax' | 'totalAmount' | 'createdAt' | 'updatedAt'
>

const QuotationEditPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { quotations, handleUpdate } = useQuotations()

  const quotation = quotations.find(q => q.id === id)

  if (!quotation) {
    return <Alert severity="error">找不到此報價單</Alert>
  }

  const onSubmit = (values: FormValues) => {
    handleUpdate({ ...quotation, ...values })
    navigate(`/quotations/${id}`)
  }

  return (
    <Box>
      <PageHeader title={`編輯 ${quotation.quotationNumber}`} />
      <QuotationForm
        editTarget={quotation}
        onSubmit={onSubmit}
        onCancel={() => navigate(`/quotations/${id}`)}
      />
    </Box>
  )
}

export default QuotationEditPage
