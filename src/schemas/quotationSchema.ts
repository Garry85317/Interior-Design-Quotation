import * as Yup from 'yup'

export const quotationItemSchema = Yup.object({
  category: Yup.string().required('類別為必填'),
  description: Yup.string().required('項目說明為必填'),
  unit: Yup.string().required('單位為必填'),
  quantity: Yup.number().required('數量為必填').min(0.01, '數量必須大於0'),
  unitPrice: Yup.number().required('單價為必填').min(0, '單價不能為負數'),
  discount: Yup.number().min(0, '折扣不能為負數').max(100, '折扣不能超過100').default(0),
})

export const quotationSchema = Yup.object({
  clientId: Yup.string().required('請選擇客戶'),
  title: Yup.string().required('報價單名稱為必填'),
  date: Yup.string().required('報價日期為必填'),
  validUntil: Yup.string().required('有效期限為必填'),
  status: Yup.string().oneOf(['draft', 'sent', 'approved', 'rejected']).default('draft'),
  items: Yup.array(quotationItemSchema).min(1, '至少需要一個報價項目'),
  taxRate: Yup.number().min(0).max(100).default(5),
  notes: Yup.string().optional().default(''),
  terms: Yup.string().optional().default(''),
})
