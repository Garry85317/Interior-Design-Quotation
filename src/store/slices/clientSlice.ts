import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Client } from '@/types'

interface ClientState {
  clients: Client[]
}

const initialState: ClientState = { clients: [] }

const clientSlice = createSlice({
  name: 'client',
  initialState,
  reducers: {
    /** 從 Supabase 批次載入，覆蓋本地 */
    setClients: (state, action: PayloadAction<Client[]>) => {
      state.clients = action.payload
    },
    addClient: (state, action: PayloadAction<Client>) => {
      state.clients.push(action.payload)
    },
    updateClient: (state, action: PayloadAction<Client>) => {
      const index = state.clients.findIndex(c => c.id === action.payload.id)
      if (index !== -1) state.clients[index] = action.payload
    },
    deleteClient: (state, action: PayloadAction<string>) => {
      state.clients = state.clients.filter(c => c.id !== action.payload)
    },
  },
})

export const { setClients, addClient, updateClient, deleteClient } = clientSlice.actions
export default clientSlice.reducer
