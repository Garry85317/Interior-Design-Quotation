import { Box, Grid, Paper, Typography, List, ListItem, ListItemText, Divider } from '@mui/material'
import StoreIcon from '@mui/icons-material/Store'
import PeopleIcon from '@mui/icons-material/People'
import DescriptionIcon from '@mui/icons-material/Description'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import { useAppSelector } from '@/store/hooks'
import StatCard from '@/components/common/StatCard'
import StatusChip from '@/components/common/StatusChip'
import { formatCurrency } from '@/utils/formatters'

const Dashboard = () => {
  const vendors = useAppSelector(s => s.vendor.vendors)
  const clients = useAppSelector(s => s.client.clients)
  const quotations = useAppSelector(s => s.quotation.quotations)

  const totalRevenue = quotations
    .filter(q => q.status === 'approved')
    .reduce((sum, q) => sum + q.totalAmount, 0)

  const recentQuotations = [...quotations]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  const clientMap = Object.fromEntries(clients.map(c => [c.id, c]))

  return (
    <Box>
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="廠商總數" value={vendors.length} icon={<StoreIcon />} color="#2196f3" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="客戶總數" value={clients.length} icon={<PeopleIcon />} color="#4caf50" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="報價單數"
            value={quotations.length}
            icon={<DescriptionIcon />}
            color="#ff9800"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="已核准金額"
            value={formatCurrency(totalRevenue)}
            icon={<AttachMoneyIcon />}
            color="#673ab7"
            subtitle="已核准報價單合計"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 3 }}
          >
            <Typography variant="subtitle1" fontWeight={700} mb={2}>
              最近報價單
            </Typography>
            {recentQuotations.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                尚無報價單
              </Typography>
            ) : (
              <List disablePadding>
                {recentQuotations.map((q, i) => (
                  <Box key={q.id}>
                    {i > 0 && <Divider />}
                    <ListItem disablePadding sx={{ py: 1 }}>
                      <ListItemText
                        primary={
                          <Box className="flex items-center justify-between">
                            <Typography variant="body2" fontWeight={600}>
                              {q.quotationNumber}
                            </Typography>
                            <StatusChip status={q.status} />
                          </Box>
                        }
                        secondary={
                          <Box className="flex justify-between mt-0.5">
                            <Typography variant="caption" color="text.secondary">
                              {clientMap[q.clientId]?.name ?? '-'}
                            </Typography>
                            <Typography variant="caption" color="primary.main" fontWeight={600}>
                              {formatCurrency(q.totalAmount)}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  </Box>
                ))}
              </List>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 3 }}
          >
            <Typography variant="subtitle1" fontWeight={700} mb={2}>
              報價狀態統計
            </Typography>
            {(['draft', 'sent', 'approved', 'rejected'] as const).map(status => {
              const count = quotations.filter(q => q.status === status).length
              const total = quotations
                .filter(q => q.status === status)
                .reduce((s, q) => s + q.totalAmount, 0)
              return (
                <Box key={status} className="flex items-center justify-between py-2">
                  <StatusChip status={status} />
                  <Typography variant="body2" color="text.secondary">
                    {count} 筆
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formatCurrency(total)}
                  </Typography>
                </Box>
              )
            })}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Dashboard
