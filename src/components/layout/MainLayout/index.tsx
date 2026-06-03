import { Box, Toolbar } from '@mui/material'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar, { DRAWER_WIDTH } from '../Sidebar'
import Header from '../Header'

const MainLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Fixed AppBar — 不佔 flex 空間 */}
      <Header onMenuClick={() => setMobileOpen(v => !v)} />

      {/* Nav Box (flex spacer) + Drawers */}
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          // 確保寬度不超出可視區域
          width: { xs: '100%', md: `calc(100% - ${DRAWER_WIDTH}px)` },
          minWidth: 0, // 防止 flex 子元件撐爆父層
          minHeight: '100vh',
          bgcolor: 'background.default',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* AppBar 高度的 spacer */}
        <Toolbar sx={{ minHeight: { xs: 56, sm: 64 } }} />

        {/* 頁面內容區 */}
        <Box
          sx={{
            flexGrow: 1,
            p: { xs: 2, sm: 3 },
            // 防止長文字或寬 table 造成水平 overflow
            overflowX: 'hidden',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}

export default MainLayout
