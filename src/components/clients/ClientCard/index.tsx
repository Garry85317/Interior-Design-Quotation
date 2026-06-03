import { Card, CardContent, CardActions, Typography, IconButton, Box, Tooltip } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import PhoneIcon from '@mui/icons-material/Phone'
import HomeIcon from '@mui/icons-material/Home'
import BusinessIcon from '@mui/icons-material/Business'
import { Client } from '@/types'

interface ClientCardProps {
  client: Client
  onEdit: (client: Client) => void
  onDelete: (id: string) => void
}

const ClientCard = ({ client, onEdit, onDelete }: ClientCardProps) => (
  <Card
    elevation={0}
    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}
  >
    <CardContent sx={{ pb: 1 }}>
      <Typography variant="subtitle1" fontWeight={700} noWrap mb={0.5}>
        {client.name}
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={1}>
        聯絡人：{client.contactPerson}
      </Typography>
      <Box className="flex items-center gap-1">
        <PhoneIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
        <Typography variant="body2" color="text.secondary">
          {client.phone}
        </Typography>
      </Box>
      <Box className="flex items-center gap-1 mt-0.5">
        <BusinessIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
        <Typography variant="body2" color="primary.main" fontWeight={500} noWrap>
          {client.projectName}
        </Typography>
      </Box>
      {client.projectAddress && (
        <Box className="flex items-center gap-1 mt-0.5">
          <HomeIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
          <Typography variant="body2" color="text.secondary" noWrap>
            {client.projectAddress}
          </Typography>
        </Box>
      )}
    </CardContent>
    <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
      <Tooltip title="編輯">
        <IconButton size="small" onClick={() => onEdit(client)}>
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="刪除">
        <IconButton size="small" color="error" onClick={() => onDelete(client.id)}>
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </CardActions>
  </Card>
)

export default ClientCard
