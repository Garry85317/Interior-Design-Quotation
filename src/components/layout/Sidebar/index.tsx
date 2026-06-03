import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import StoreIcon from '@mui/icons-material/Store'
import PeopleIcon from '@mui/icons-material/People'
import DescriptionIcon from '@mui/icons-material/Description'
import CloseIcon from '@mui/icons-material/Close'
import { useLocation, useNavigate } from 'react-router-dom'

export const DRAWER_WIDTH = 240

const NAV_ITEMS = [
  { label: '總覽', path: '/', icon: <DashboardIcon /> },
  { label: '廠商管理', path: '/vendors', icon: <StoreIcon /> },
  { label: '客戶管理', path: '/clients', icon: <PeopleIcon /> },
  { label: '報價管理', path: '/quotations', icon: <DescriptionIcon /> },
]

interface SidebarContentProps {
  onClose?: () => void
}

const SidebarContent = ({ onClose }: SidebarContentProps) => {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2,
          py: 2.5,
          minHeight: 64,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              bgcolor: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <DescriptionIcon sx={{ color: 'white', fontSize: 20 }} />
          </Box>
          <Box>
            <Typography variant="subtitle2" fontWeight={700} lineHeight={1.2}>
              室內設計
            </Typography>
            <Typography variant="caption" color="text.secondary">
              報價系統
            </Typography>
          </Box>
        </Box>
        {/* 只在 mobile drawer 顯示關閉按鈕 */}
        {onClose && (
          <IconButton size="small" onClick={onClose} sx={{ display: { md: 'none' } }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
      </Box>

      <Divider />

      {/* Nav */}
      <List sx={{ px: 1, pt: 1, flexGrow: 1 }}>
        {NAV_ITEMS.map(item => {
          const active =
            item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
          return (
            <ListItemButton
              key={item.path}
              selected={active}
              onClick={() => {
                navigate(item.path)
                onClose?.()
              }}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: 'white',
                  '& .MuiListItemIcon-root': { color: 'white' },
                  '&:hover': { bgcolor: 'primary.dark' },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 38 }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: 14, fontWeight: active ? 600 : 400 }}
              />
            </ListItemButton>
          )
        })}
      </List>
    </Box>
  )
}

interface SidebarProps {
  mobileOpen: boolean
  onClose: () => void
}

const Sidebar = ({ mobileOpen, onClose }: SidebarProps) => (
  // 這個 Box 作為 flex spacer，讓 main content 正確偏移
  <Box
    component="nav"
    sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
    aria-label="navigation"
  >
    {/* Mobile: temporary overlay drawer */}
    <Drawer
      variant="temporary"
      open={mobileOpen}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        display: { xs: 'block', md: 'none' },
        '& .MuiDrawer-paper': {
          boxSizing: 'border-box',
          width: DRAWER_WIDTH,
        },
      }}
    >
      <SidebarContent onClose={onClose} />
    </Drawer>

    {/* Desktop: permanent sidebar */}
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: 'none', md: 'block' },
        '& .MuiDrawer-paper': {
          boxSizing: 'border-box',
          width: DRAWER_WIDTH,
          borderRight: '1px solid',
          borderColor: 'divider',
        },
      }}
      open
    >
      <SidebarContent />
    </Drawer>
  </Box>
)

export default Sidebar
