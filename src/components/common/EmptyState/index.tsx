import { Box, Typography } from '@mui/material'
import InboxIcon from '@mui/icons-material/Inbox'

interface EmptyStateProps {
  message?: string
  icon?: React.ReactNode
}

const EmptyState = ({ message = '尚無資料', icon }: EmptyStateProps) => (
  <Box className="flex flex-col items-center justify-center py-16 text-gray-400">
    {icon ?? <InboxIcon sx={{ fontSize: 64, mb: 2, opacity: 0.4 }} />}
    <Typography variant="body1" color="text.secondary">
      {message}
    </Typography>
  </Box>
)

export default EmptyState
