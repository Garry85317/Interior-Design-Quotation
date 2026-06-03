import { Box, Card, CardContent, Typography } from '@mui/material'

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  color?: string
  subtitle?: string
}

const StatCard = ({ title, value, icon, color = '#673ab7', subtitle }: StatCardProps) => (
  <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
    <CardContent className="flex items-center gap-4 p-5">
      <Box
        className="flex items-center justify-center rounded-2xl"
        sx={{ width: 56, height: 56, bgcolor: `${color}18`, color }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="h5" fontWeight={700}>
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" color="text.disabled">
            {subtitle}
          </Typography>
        )}
      </Box>
    </CardContent>
  </Card>
)

export default StatCard
