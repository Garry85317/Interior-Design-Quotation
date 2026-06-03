export interface Vendor {
  id: string
  name: string
  contactPerson: string
  phone: string
  email: string
  address: string
  category: string
  taxId: string
  notes: string
  createdAt: string
  updatedAt: string
}

export type VendorFormValues = Omit<Vendor, 'id' | 'createdAt' | 'updatedAt'>
