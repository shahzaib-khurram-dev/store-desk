import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';

export default function ShimmerCard() {
  return (
    <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
      {Array.from({ length: 12 }).map((_, i) => (
        <Grid key={i} size={{ xs: 6, sm: 4, md: 3 }}>
          <Card sx={{ height: '100%', boxShadow: 'none' }}>
            <Skeleton variant="rectangular" height={220} sx={{ borderRadius: 0 }} />
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Skeleton variant="rounded" width={86} height={24} />
                <Skeleton variant="circular" width={28} height={28} />
              </Box>
              <Skeleton variant="text" height={28} sx={{ fontSize: '1.1rem' }} />
              <Skeleton variant="text" width="60%" height={20} />
              <Skeleton variant="rounded" width="100%" height={40} sx={{ mt: 0.5 }} />
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}