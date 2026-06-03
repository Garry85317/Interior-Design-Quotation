import * as Yup from 'yup'

export const vendorSchema = Yup.object({
  name: Yup.string().required('廠商名稱為必填'),
  contactPerson: Yup.string().required('聯絡人為必填'),
  phone: Yup.string().required('電話為必填'),
  email: Yup.string().email('請輸入有效的電子郵件').optional().default(''),
  address: Yup.string().optional().default(''),
  category: Yup.string().required('類別為必填'),
  taxId: Yup.string().optional().default(''),
  notes: Yup.string().optional().default(''),
})
