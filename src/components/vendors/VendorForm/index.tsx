import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid } from '@mui/material'
import { Formik, Form } from 'formik'
import { FormTextField, FormSelectField } from '@/components/common/FormField'
import { vendorSchema } from '@/schemas/vendorSchema'
import { Vendor, VendorFormValues } from '@/types'
import { VENDOR_CATEGORIES } from '@/constants'

const EMPTY_VALUES: VendorFormValues = {
  name: '',
  contactPerson: '',
  phone: '',
  email: '',
  address: '',
  category: '',
  taxId: '',
  notes: '',
}

interface VendorFormProps {
  open: boolean
  editTarget: Vendor | null
  onClose: () => void
  onSubmit: (values: VendorFormValues, id?: string) => void
}

const VendorForm = ({ open, editTarget, onClose, onSubmit }: VendorFormProps) => {
  const initialValues: VendorFormValues = editTarget
    ? {
        name: editTarget.name,
        contactPerson: editTarget.contactPerson,
        phone: editTarget.phone,
        email: editTarget.email,
        address: editTarget.address,
        category: editTarget.category,
        taxId: editTarget.taxId,
        notes: editTarget.notes,
      }
    : EMPTY_VALUES

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{editTarget ? '編輯廠商' : '新增廠商'}</DialogTitle>
      <Formik
        initialValues={initialValues}
        validationSchema={vendorSchema}
        enableReinitialize
        onSubmit={(values, helpers) => {
          onSubmit(values, editTarget?.id)
          helpers.resetForm()
          onClose()
        }}
      >
        {({ isSubmitting }) => (
          <Form>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <FormTextField name="name" label="廠商名稱" required size="small" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormSelectField
                    name="category"
                    label="類別"
                    required
                    size="small"
                    options={VENDOR_CATEGORIES.map(c => ({ value: c, label: c }))}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormTextField name="contactPerson" label="聯絡人" required size="small" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormTextField name="phone" label="電話" required size="small" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormTextField name="email" label="Email" size="small" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormTextField name="taxId" label="統一編號" size="small" />
                </Grid>
                <Grid item xs={12}>
                  <FormTextField name="address" label="地址" size="small" />
                </Grid>
                <Grid item xs={12}>
                  <FormTextField name="notes" label="備註" size="small" multiline rows={3} />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
              <Button onClick={onClose}>取消</Button>
              <Button type="submit" variant="contained" disabled={isSubmitting}>
                {editTarget ? '儲存' : '新增'}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  )
}

export default VendorForm
