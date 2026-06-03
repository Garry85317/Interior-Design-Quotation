import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Vendor } from '@/types'

interface VendorState {
  vendors: Vendor[]
}

const initialState: VendorState = { vendors: [] }

const vendorSlice = createSlice({
  name: 'vendor',
  initialState,
  reducers: {
    /** 從 Supabase 批次載入，覆蓋本地 */
    setVendors: (state, action: PayloadAction<Vendor[]>) => {
      state.vendors = action.payload
    },
    addVendor: (state, action: PayloadAction<Vendor>) => {
      state.vendors.push(action.payload)
    },
    updateVendor: (state, action: PayloadAction<Vendor>) => {
      const index = state.vendors.findIndex(v => v.id === action.payload.id)
      if (index !== -1) state.vendors[index] = action.payload
    },
    deleteVendor: (state, action: PayloadAction<string>) => {
      state.vendors = state.vendors.filter(v => v.id !== action.payload)
    },
  },
})

export const { setVendors, addVendor, updateVendor, deleteVendor } = vendorSlice.actions
export default vendorSlice.reducer
