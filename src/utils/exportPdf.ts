import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { Quotation, Client } from '@/types'
import { formatDate, formatCurrency } from './formatters'
import { QUOTATION_STATUS_LABELS } from '@/constants'

export const exportQuotationToPdf = (quotation: Quotation, client: Client | undefined) => {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })

  doc.setFont('helvetica')
  doc.setFontSize(20)
  doc.text('QUOTATION', 105, 20, { align: 'center' })

  doc.setFontSize(10)
  doc.text(`報價單號: ${quotation.quotationNumber}`, 14, 35)
  doc.text(`報價日期: ${formatDate(quotation.date)}`, 14, 41)
  doc.text(`有效期限: ${formatDate(quotation.validUntil)}`, 14, 47)
  doc.text(`狀態: ${QUOTATION_STATUS_LABELS[quotation.status]}`, 14, 53)

  doc.text(`客戶: ${client?.name ?? ''}`, 120, 35)
  doc.text(`聯絡人: ${client?.contactPerson ?? ''}`, 120, 41)
  doc.text(`電話: ${client?.phone ?? ''}`, 120, 47)
  doc.text(`專案: ${client?.projectName ?? ''}`, 120, 53)

  doc.setFontSize(13)
  doc.text(quotation.title, 105, 65, { align: 'center' })

  autoTable(doc, {
    startY: 72,
    head: [['類別', '項目說明', '單位', '數量', '單價', '折扣%', '金額']],
    body: quotation.items.map(item => [
      item.category,
      item.description,
      item.unit,
      item.quantity,
      formatCurrency(item.unitPrice),
      `${item.discount}%`,
      formatCurrency(item.amount),
    ]),
    foot: [
      ['', '', '', '', '', '小計', formatCurrency(quotation.subtotal)],
      ['', '', '', '', '', `稅金(${quotation.taxRate}%)`, formatCurrency(quotation.tax)],
      ['', '', '', '', '', '總計', formatCurrency(quotation.totalAmount)],
    ],
    headStyles: { fillColor: [103, 58, 183], fontSize: 9 },
    footStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: 'bold' },
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { cellWidth: 22 },
      1: { cellWidth: 60 },
      2: { cellWidth: 12 },
      3: { cellWidth: 14 },
      4: { cellWidth: 22 },
      5: { cellWidth: 14 },
      6: { cellWidth: 22 },
    },
  })

  const finalY = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 8

  if (quotation.notes) {
    doc.setFontSize(9)
    doc.text('備註:', 14, finalY)
    const noteLines = doc.splitTextToSize(quotation.notes, 182)
    doc.text(noteLines, 14, finalY + 5)
  }

  if (quotation.terms) {
    const termsY = quotation.notes ? finalY + 20 : finalY
    doc.setFontSize(9)
    doc.text('付款條件:', 14, termsY)
    const termLines = doc.splitTextToSize(quotation.terms, 182)
    doc.text(termLines, 14, termsY + 5)
  }

  doc.save(`${quotation.quotationNumber}_${client?.name ?? '報價單'}.pdf`)
}
