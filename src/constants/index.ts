export const VENDOR_CATEGORIES = [
  '木作工程',
  '油漆工程',
  '水電工程',
  '泥作工程',
  '磁磚工程',
  '地板工程',
  '燈具照明',
  '空調工程',
  '鐵件工程',
  '玻璃工程',
  '系統櫃',
  '窗簾布飾',
  '傢俱傢飾',
  '廚具設備',
  '衛浴設備',
  '其他',
] as const

export const QUOTATION_ITEM_CATEGORIES = [
  '木作工程',
  '油漆工程',
  '水電工程',
  '泥作工程',
  '磁磚工程',
  '地板工程',
  '燈具照明',
  '空調工程',
  '鐵件工程',
  '玻璃工程',
  '系統櫃',
  '窗簾布飾',
  '傢俱傢飾',
  '廚具設備',
  '衛浴設備',
  '設計費',
  '其他',
] as const

export const QUOTATION_UNITS = [
  '式',
  '坪',
  '㎡',
  '才',
  '個',
  '組',
  '台',
  '支',
  '片',
  '米',
  '尺',
  '項',
] as const

export const QUOTATION_STATUS_LABELS: Record<string, string> = {
  draft: '草稿',
  sent: '已送出',
  approved: '已核准',
  rejected: '已拒絕',
}

export const QUOTATION_STATUS_COLORS: Record<string, 'default' | 'primary' | 'success' | 'error'> =
  {
    draft: 'default',
    sent: 'primary',
    approved: 'success',
    rejected: 'error',
  }

export const DEFAULT_TAX_RATE = 5

export const DEFAULT_TERMS = `1. 本報價單有效期限為報價日起30天。
2. 工程款項分期付款：簽約時付30%、施工前付40%、完工後付30%。
3. 工程保固期限：完工後一年。
4. 材料如有缺貨，將以同等級材料替代，並事先告知業主。
5. 本報價單不含稅，如需開立發票，另加計5%營業稅。`
