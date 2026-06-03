import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Quotation, QuotationItem } from '@/types'
import { generateId, generateQuotationNumber } from '@/utils/idGenerator'
import dayjs from 'dayjs'

interface QuotationState {
  quotations: Quotation[]
  quotationCounter: number
}

const initialState: QuotationState = {
  quotations: [],
  quotationCounter: 0,
}

const calcTotals = (items: QuotationItem[], taxRate: number) => {
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0)
  const tax = Math.round(subtotal * (taxRate / 100))
  return { subtotal, tax, totalAmount: subtotal + tax }
}

const quotationSlice = createSlice({
  name: 'quotation',
  initialState,
  reducers: {
    addQuotation: (
      state,
      action: PayloadAction<
        Omit<
          Quotation,
          'id' | 'quotationNumber' | 'subtotal' | 'tax' | 'totalAmount' | 'createdAt' | 'updatedAt'
        >
      >,
    ) => {
      const now = dayjs().toISOString()
      const counter = state.quotationCounter + 1
      const { subtotal, tax, totalAmount } = calcTotals(
        action.payload.items,
        action.payload.taxRate,
      )
      state.quotationCounter = counter
      state.quotations.push({
        ...action.payload,
        id: generateId(),
        quotationNumber: generateQuotationNumber(counter),
        subtotal,
        tax,
        totalAmount,
        createdAt: now,
        updatedAt: now,
      })
    },
    updateQuotation: (
      state,
      action: PayloadAction<Omit<Quotation, 'subtotal' | 'tax' | 'totalAmount'>>,
    ) => {
      const index = state.quotations.findIndex(q => q.id === action.payload.id)
      if (index !== -1) {
        const { subtotal, tax, totalAmount } = calcTotals(
          action.payload.items,
          action.payload.taxRate,
        )
        state.quotations[index] = {
          ...action.payload,
          subtotal,
          tax,
          totalAmount,
          updatedAt: dayjs().toISOString(),
        }
      }
    },
    deleteQuotation: (state, action: PayloadAction<string>) => {
      state.quotations = state.quotations.filter(q => q.id !== action.payload)
    },
    updateQuotationStatus: (
      state,
      action: PayloadAction<{ id: string; status: Quotation['status'] }>,
    ) => {
      const q = state.quotations.find(q => q.id === action.payload.id)
      if (q) {
        q.status = action.payload.status
        q.updatedAt = dayjs().toISOString()
      }
    },
  },
})

export const { addQuotation, updateQuotation, deleteQuotation, updateQuotationStatus } =
  quotationSlice.actions
export default quotationSlice.reducer
