import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Quotation } from '@/types'

interface QuotationState {
  quotations: Quotation[]
  quotationCounter: number
}

const initialState: QuotationState = {
  quotations: [],
  quotationCounter: 0,
}

/** 從報價單號（QT-YYYYMM-XXXX）解析序號 */
const extractCounter = (quotationNumber: string): number => {
  const match = quotationNumber.match(/-(\d+)$/)
  return match ? parseInt(match[1], 10) : 0
}

const quotationSlice = createSlice({
  name: 'quotation',
  initialState,
  reducers: {
    /** 從 Supabase 批次載入，同時從最大序號還原計數器 */
    setQuotations: (state, action: PayloadAction<Quotation[]>) => {
      state.quotations = action.payload
      state.quotationCounter = action.payload.reduce(
        (max, q) => Math.max(max, extractCounter(q.quotationNumber)),
        0,
      )
    },
    addQuotation: (state, action: PayloadAction<Quotation>) => {
      state.quotations.push(action.payload)
      state.quotationCounter = extractCounter(action.payload.quotationNumber)
    },
    updateQuotation: (state, action: PayloadAction<Quotation>) => {
      const index = state.quotations.findIndex(q => q.id === action.payload.id)
      if (index !== -1) state.quotations[index] = action.payload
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
        q.updatedAt = new Date().toISOString()
      }
    },
  },
})

export const {
  setQuotations,
  addQuotation,
  updateQuotation,
  deleteQuotation,
  updateQuotationStatus,
} = quotationSlice.actions
export default quotationSlice.reducer
