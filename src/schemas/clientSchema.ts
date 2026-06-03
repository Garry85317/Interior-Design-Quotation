import * as Yup from 'yup'

export const clientSchema = Yup.object({
  name: Yup.string().required('客戶名稱為必填'),
  contactPerson: Yup.string().required('聯絡人為必填'),
  phone: Yup.string().required('電話為必填'),
  email: Yup.string().email('請輸入有效的電子郵件').optional().default(''),
  address: Yup.string().optional().default(''),
  projectName: Yup.string().required('專案名稱為必填'),
  projectAddress: Yup.string().optional().default(''),
  notes: Yup.string().optional().default(''),
})
