import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Vendor } from '@/types'
import { generateId } from '@/utils/idGenerator'
import dayjs from 'dayjs'

interface VendorState {
  vendors: Vendor[]
}

const initialState: VendorState = {
  vendors: [],
}

const vendorSlice = createSlice({
  name: 'vendor',
  initialState,
  reducers: {
    addVendor: (state, action: PayloadAction<Omit<Vendor, 'id' | 'createdAt' | 'updatedAt'>>) => {
      const now = dayjs().toISOString()
      state.vendors.push({
        ...action.payload,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      })
    },
    updateVendor: (state, action: PayloadAction<Vendor>) => {
      const index = state.vendors.findIndex(v => v.id === action.payload.id)
      if (index !== -1) {
        state.vendors[index] = { ...action.payload, updatedAt: dayjs().toISOString() }
      }
    },
    deleteVendor: (state, action: PayloadAction<string>) => {
      state.vendors = state.vendors.filter(v => v.id !== action.payload)
    },
  },
})

export const { addVendor, updateVendor, deleteVendor } = vendorSlice.actions
export default vendorSlice.reducer
