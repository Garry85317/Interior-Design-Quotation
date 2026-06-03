import { createHashRouter } from 'react-router-dom'
import MainLayout from '@/components/layout/MainLayout'
import Dashboard from '@/pages/Dashboard'
import VendorsPage from '@/pages/Vendors'
import ClientsPage from '@/pages/Clients'
import QuotationsPage from '@/pages/Quotations'
import QuotationNewPage from '@/pages/QuotationNew'
import QuotationDetailPage from '@/pages/QuotationDetail'
import QuotationEditPage from '@/pages/QuotationEdit'

export const router = createHashRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'vendors', element: <VendorsPage /> },
      { path: 'clients', element: <ClientsPage /> },
      { path: 'quotations', element: <QuotationsPage /> },
      { path: 'quotations/new', element: <QuotationNewPage /> },
      { path: 'quotations/:id', element: <QuotationDetailPage /> },
      { path: 'quotations/:id/edit', element: <QuotationEditPage /> },
    ],
  },
])
