import { TextField, Button, Box } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

export default function Form() {
  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("Ім’я обов’язкове")
        .min(2, "Мінімум 2 символи"),
      email: Yup.string()
        .email("Невірний формат email")
        .required("Email обов’язковий"),
    }),
    onSubmit: (values, { resetForm }) => {
      console.log("Надіслані дані:", values);
      resetForm(); // очищення форми після надсилання
    },
  });

  return (
    <Box component="form" onSubmit={formik.handleSubmit} sx={{ p: 2 }}>
      <TextField
        fullWidth
        id="name"
        name="name"
        label="Ім’я"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.name && Boolean(formik.errors.name)}
        helperText={formik.touched.name && formik.errors.name}
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth
        id="email"
        name="email"
        label="Email"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
        sx={{ mb: 2 }}
      />
      <Button color="primary" variant="contained" type="submit">
        Надіслати
      </Button>
    </Box>
  );
}