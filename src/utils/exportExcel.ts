import * as XLSX from 'xlsx'
import { Quotation } from '@/types'
import { Client } from '@/types'
import { formatDate } from './formatters'
import { QUOTATION_STATUS_LABELS } from '@/constants'

export const exportQuotationToExcel = (quotation: Quotation, client: Client | undefined) => {
  const wb = XLSX.utils.book_new()

  const headerData = [
    ['報價單號', quotation.quotationNumber],
    ['報價日期', formatDate(quotation.date)],
    ['有效期限', formatDate(quotation.validUntil)],
    ['狀態', QUOTATION_STATUS_LABELS[quotation.status]],
    ['客戶名稱', client?.name ?? ''],
    ['聯絡人', client?.contactPerson ?? ''],
    ['專案名稱', client?.projectName ?? ''],
    ['報價標題', quotation.title],
    [],
  ]

  const itemHeaders = ['類別', '項目說明', '單位', '數量', '單價', '折扣(%)', '金額']
  const itemRows = quotation.items.map(item => [
    item.category,
    item.description,
    item.unit,
    item.quantity,
    item.unitPrice,
    item.discount,
    item.amount,
  ])

  const summaryData = [
    [],
    ['', '', '', '', '', '小計', quotation.subtotal],
    ['', '', '', '', '', `稅金(${quotation.taxRate}%)`, quotation.tax],
    ['', '', '', '', '', '總計', quotation.totalAmount],
  ]

  const allData = [...headerData, itemHeaders, ...itemRows, ...summaryData]

  if (quotation.notes) allData.push([], ['備註', quotation.notes])
  if (quotation.terms) allData.push([], ['付款條件', quotation.terms])

  const ws = XLSX.utils.aoa_to_sheet(allData)

  ws['!cols'] = [
    { wch: 14 },
    { wch: 30 },
    { wch: 8 },
    { wch: 8 },
    { wch: 12 },
    { wch: 10 },
    { wch: 14 },
  ]

  XLSX.utils.book_append_sheet(wb, ws, '報價單')
  XLSX.writeFile(wb, `${quotation.quotationNumber}_${client?.name ?? '報價單'}.xlsx`)
}

export const exportVendorsToExcel = (vendors: import('@/types').Vendor[]) => {
  const headers = ['廠商名稱', '類別', '聯絡人', '電話', 'Email', '地址', '統一編號', '備註']
  const rows = vendors.map(v => [
    v.name,
    v.category,
    v.contactPerson,
    v.phone,
    v.email,
    v.address,
    v.taxId,
    v.notes,
  ])
  const ws = XLSX.utils.aoa_to_sheet([headers, ...rows])
  ws['!cols'] = headers.map(() => ({ wch: 20 }))
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '廠商清單')
  XLSX.writeFile(wb, '廠商清單.xlsx')
}

export const exportClientsToExcel = (clients: Client[]) => {
  const headers = ['客戶名稱', '聯絡人', '電話', 'Email', '地址', '專案名稱', '專案地址', '備註']
  const rows = clients.map(c => [
    c.name,
    c.contactPerson,
    c.phone,
    c.email,
    c.address,
    c.projectName,
    c.projectAddress,
    c.notes,
  ])
  const ws = XLSX.utils.aoa_to_sheet([headers, ...rows])
  ws['!cols'] = headers.map(() => ({ wch: 20 }))
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, '客戶清單')
  XLSX.writeFile(wb, '客戶清單.xlsx')
}
