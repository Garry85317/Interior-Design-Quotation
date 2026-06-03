import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  IconButton,
  Box,
  Tooltip,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import { Vendor } from '@/types'

interface VendorCardProps {
  vendor: Vendor
  onEdit: (vendor: Vendor) => void
  onDelete: (id: string) => void
}

const VendorCard = ({ vendor, onEdit, onDelete }: VendorCardProps) => (
  <Card
    elevation={0}
    sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}
  >
    <CardContent sx={{ pb: 1 }}>
      <Box className="flex items-start justify-between mb-2">
        <Box flex={1}>
          <Typography variant="subtitle1" fontWeight={700} noWrap>
            {vendor.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            聯絡人：{vendor.contactPerson}
          </Typography>
        </Box>
        <Chip
          label={vendor.category}
          size="small"
          color="primary"
          variant="outlined"
          sx={{ ml: 1, flexShrink: 0 }}
        />
      </Box>
      <Box className="flex items-center gap-1 mt-1">
        <PhoneIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
        <Typography variant="body2" color="text.secondary">
          {vendor.phone}
        </Typography>
      </Box>
      {vendor.email && (
        <Box className="flex items-center gap-1 mt-0.5">
          <EmailIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
          <Typography variant="body2" color="text.secondary" noWrap>
            {vendor.email}
          </Typography>
        </Box>
      )}
      {vendor.taxId && (
        <Typography variant="caption" color="text.disabled" display="block" mt={0.5}>
          統編：{vendor.taxId}
        </Typography>
      )}
      {vendor.notes && (
        <Typography
          variant="caption"
          color="text.disabled"
          display="block"
          mt={1}
          sx={{
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {vendor.notes}
        </Typography>
      )}
    </CardContent>
    <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
      <Tooltip title="編輯">
        <IconButton size="small" onClick={() => onEdit(vendor)}>
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="刪除">
        <IconButton size="small" color="error" onClick={() => onDelete(vendor.id)}>
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </CardActions>
  </Card>
)

export default VendorCard
