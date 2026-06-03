export interface Client {
  id: string
  name: string
  contactPerson: string
  phone: string
  email: string
  address: string
  projectName: string
  projectAddress: string
  notes: string
  createdAt: string
  updatedAt: string
}

export type ClientFormValues = Omit<Client, 'id' | 'createdAt' | 'updatedAt'>
