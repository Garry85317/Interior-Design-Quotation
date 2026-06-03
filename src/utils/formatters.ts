import dayjs from 'dayjs'

export const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('zh-TW', {
    style: 'currency',
    currency: 'TWD',
    minimumFractionDigits: 0,
  }).format(value)

export const formatNumber = (value: number): string => new Intl.NumberFormat('zh-TW').format(value)

export const formatDate = (dateStr: string, fmt = 'YYYY/MM/DD'): string =>
  dateStr ? dayjs(dateStr).format(fmt) : '-'
