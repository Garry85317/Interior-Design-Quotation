import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Client } from '@/types'
import { generateId } from '@/utils/idGenerator'
import dayjs from 'dayjs'

interface ClientState {
  clients: Client[]
}

const initialState: ClientState = {
  clients: [],
}

const clientSlice = createSlice({
  name: 'client',
  initialState,
  reducers: {
    addClient: (state, action: PayloadAction<Omit<Client, 'id' | 'createdAt' | 'updatedAt'>>) => {
      const now = dayjs().toISOString()
      state.clients.push({
        ...action.payload,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      })
    },
    updateClient: (state, action: PayloadAction<Client>) => {
      const index = state.clients.findIndex(c => c.id === action.payload.id)
      if (index !== -1) {
        state.clients[index] = { ...action.payload, updatedAt: dayjs().toISOString() }
      }
    },
    deleteClient: (state, action: PayloadAction<string>) => {
      state.clients = state.clients.filter(c => c.id !== action.payload)
    },
  },
})

export const { addClient, updateClient, deleteClient } = clientSlice.actions
export default clientSlice.reducer
