import { useEffect, useState } from 'react'
import { ThemeProvider, CssBaseline, Box, CircularProgress, Typography } from '@mui/material'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { RouterProvider } from 'react-router-dom'
import { store, persistor } from '@/store'
import { router } from '@/router'
import { theme } from '@/theme'
import { isSupabaseEnabled } from '@/lib/supabase'
import { vendorService } from '@/services/vendorService'
import { clientService } from '@/services/clientService'
import { quotationService } from '@/services/quotationService'
import { setVendors } from '@/store/slices/vendorSlice'
import { setClients } from '@/store/slices/clientSlice'
import { setQuotations } from '@/store/slices/quotationSlice'
import { useAppDispatch } from '@/store/hooks'

/** 啟動時從 Supabase 載入所有資料，再渲染路由 */
const AppContent = () => {
  const dispatch = useAppDispatch()
  const [ready, setReady] = useState(!isSupabaseEnabled)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isSupabaseEnabled) return

    const init = async () => {
      try {
        const [vendors, clients, quotations] = await Promise.all([
          vendorService.getAll(),
          clientService.getAll(),
          quotationService.getAll(),
        ])
        dispatch(setVendors(vendors))
        dispatch(setClients(clients))
        dispatch(setQuotations(quotations))
      } catch (e) {
        console.error('Supabase 載入失敗:', e)
        setError('無法連接至資料庫，請確認 Supabase 設定是否正確。')
      } finally {
        setReady(true)
      }
    }

    init()
  }, [dispatch])

  if (!ready) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          bgcolor: 'background.default',
        }}
      >
        <CircularProgress color="primary" />
        <Typography variant="body2" color="text.secondary">
          載入資料中...
        </Typography>
      </Box>
    )
  }

  if (error) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          p: 3,
          bgcolor: 'background.default',
        }}
      >
        <Typography variant="h6" color="error">
          連線失敗
        </Typography>
        <Typography variant="body2" color="text.secondary" textAlign="center">
          {error}
        </Typography>
        <Typography variant="caption" color="text.disabled">
          資料仍可從本地快取讀取，請重新整理頁面。
        </Typography>
      </Box>
    )
  }

  return <RouterProvider router={router} />
}

const App = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppContent />
      </ThemeProvider>
    </PersistGate>
  </Provider>
)

export default App
