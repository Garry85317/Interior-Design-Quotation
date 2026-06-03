import { Box, Button, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

interface PageHeaderProps {
  title: string
  subtitle?: string
  actionLabel?: string
  onAction?: () => void
  extra?: React.ReactNode
}

const PageHeader = ({ title, subtitle, actionLabel, onAction, extra }: PageHeaderProps) => (
  <Box
    sx={{
      display: 'flex',
      alignItems: { sm: 'center' },
      flexDirection: { xs: 'column', sm: 'row' },
      gap: 2,
      mb: 3,
    }}
  >
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography variant="h5" fontWeight={700} sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" color="text.secondary" mt={0.5}>
          {subtitle}
        </Typography>
      )}
    </Box>

    <Box
      sx={{
        display: 'flex',
        gap: 1,
        flexWrap: 'wrap',
        flexShrink: 0,
        alignSelf: { xs: 'flex-start', sm: 'center' },
      }}
    >
      {extra}
      {actionLabel && onAction && (
        <Button variant="contained" startIcon={<AddIcon />} onClick={onAction} size="medium">
          {actionLabel}
        </Button>
      )}
    </Box>
  </Box>
)

export default PageHeader
