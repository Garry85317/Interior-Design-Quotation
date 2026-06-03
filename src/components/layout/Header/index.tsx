import { AppBar, IconButton, Toolbar, Typography, Box } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { DRAWER_WIDTH } from '../Sidebar'
import { useLocation } from 'react-router-dom'

const PAGE_TITLES: Record<string, string> = {
  '/': '總覽',
  '/vendors': '廠商管理',
  '/clients': '客戶管理',
  '/quotations': '報價管理',
  '/quotations/new': '新增報價單',
}

const getTitle = (pathname: string) => {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname]
  if (pathname.match(/^\/quotations\/[^/]+\/edit$/)) return '編輯報價單'
  if (pathname.match(/^\/quotations\/.+$/)) return '報價單詳情'
  return '室內設計報價系統'
}

interface HeaderProps {
  onMenuClick: () => void
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const location = useLocation()

  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={{
        width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
        ml: { md: `${DRAWER_WIDTH}px` },
        borderBottom: '1px solid',
        borderColor: 'divider',
        zIndex: theme => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 56, sm: 64 } }}>
        {/* 漢堡選單：只在 mobile 顯示 */}
        <IconButton
          edge="start"
          onClick={onMenuClick}
          sx={{ mr: 1.5, display: { md: 'none' } }}
          aria-label="開啟選單"
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          fontWeight={600}
          noWrap
          sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}
        >
          {getTitle(location.pathname)}
        </Typography>

        <Box flex={1} />
      </Toolbar>
    </AppBar>
  )
}

export default Header
