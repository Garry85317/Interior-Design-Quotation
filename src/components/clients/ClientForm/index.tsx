import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid } from '@mui/material'
import { Formik, Form } from 'formik'
import { FormTextField } from '@/components/common/FormField'
import { clientSchema } from '@/schemas/clientSchema'
import { Client, ClientFormValues } from '@/types'

const EMPTY_VALUES: ClientFormValues = {
  name: '',
  contactPerson: '',
  phone: '',
  email: '',
  address: '',
  projectName: '',
  projectAddress: '',
  notes: '',
}

interface ClientFormProps {
  open: boolean
  editTarget: Client | null
  onClose: () => void
  onSubmit: (values: ClientFormValues, id?: string) => void
}

const ClientForm = ({ open, editTarget, onClose, onSubmit }: ClientFormProps) => {
  const initialValues: ClientFormValues = editTarget
    ? {
        name: editTarget.name,
        contactPerson: editTarget.contactPerson,
        phone: editTarget.phone,
        email: editTarget.email,
        address: editTarget.address,
        projectName: editTarget.projectName,
        projectAddress: editTarget.projectAddress,
        notes: editTarget.notes,
      }
    : EMPTY_VALUES

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{editTarget ? '編輯客戶' : '新增客戶'}</DialogTitle>
      <Formik
        initialValues={initialValues}
        validationSchema={clientSchema}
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
                  <FormTextField name="name" label="客戶名稱" required size="small" />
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
                <Grid item xs={12}>
                  <FormTextField name="address" label="客戶地址" size="small" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormTextField name="projectName" label="專案名稱" required size="small" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormTextField name="projectAddress" label="施工地址" size="small" />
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

export default ClientForm
