import { Card, CardContent, Typography } from '@mui/material';

export default function InfoCard() {
  return (
    <Card sx={{ maxWidth: 300, m: 2 }}>
      <CardContent>
        <Typography variant="h5">Заголовок</Typography>
        <Typography variant="body2">Це приклад картки з Material UI.</Typography>
      </CardContent>
    </Card>
  );
}