import {
  TextField,
  TextFieldProps,
  MenuItem,
  FormHelperText,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material'
import { useField } from 'formik'

type FormTextFieldProps = TextFieldProps & {
  name: string
}

export const FormTextField = ({ name, ...props }: FormTextFieldProps) => {
  const [field, meta] = useField(name)
  return (
    <TextField
      {...field}
      {...props}
      error={meta.touched && Boolean(meta.error)}
      helperText={meta.touched && meta.error}
      fullWidth
    />
  )
}

interface FormSelectFieldProps {
  name: string
  label: string
  options: { value: string; label: string }[]
  required?: boolean
  size?: 'small' | 'medium'
}

export const FormSelectField = ({
  name,
  label,
  options,
  required,
  size = 'medium',
}: FormSelectFieldProps) => {
  const [field, meta] = useField(name)
  return (
    <FormControl fullWidth error={meta.touched && Boolean(meta.error)} size={size}>
      <InputLabel required={required}>{label}</InputLabel>
      <Select {...field} label={label}>
        {options.map(opt => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
      {meta.touched && meta.error && <FormHelperText>{meta.error}</FormHelperText>}
    </FormControl>
  )
}
