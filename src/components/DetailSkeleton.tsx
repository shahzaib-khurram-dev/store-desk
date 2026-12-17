import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Skeleton from "@mui/material/Skeleton";

export default function DetailSkeleton() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
      <Skeleton variant="rounded" width={110} height={36} sx={{ mb: 2 }} />

      <Grid container spacing={{ xs: 3, md: 5 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ position: 'sticky', top: 84 }}>
            <Skeleton variant="rounded" sx={{ width: '100%', aspectRatio: '1 / 1', borderRadius: 3 }} />
            <Grid container spacing={1.5} sx={{ mt: 1.5 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Grid size={{ xs: 3, sm: 2.4 }} key={i}>
                  <Skeleton variant="rounded" sx={{ width: '100%', aspectRatio: '1 / 1', borderRadius: 2 }} />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
            <Skeleton variant="rounded" width={96} height={26} />
            <Skeleton variant="rounded" width={76} height={26} />
          </Stack>

          <Skeleton variant="text" height={48} sx={{ width: '100%' }} />
          <Skeleton variant="text" height={22} sx={{ width: '45%', mt: 0.5 }} />

          <Stack direction="row" spacing={1.5} sx={{ my: 2, alignItems: 'center' }}>
            <Skeleton variant="rounded" width={72} height={26} />
            <Skeleton variant="text" width={90} height={22} />
            <Skeleton variant="text" width={100} height={22} />
          </Stack>

          <Skeleton variant="rounded" height={1} sx={{ width: '100%' }} />

          <Stack direction="row" spacing={1.5} sx={{ my: 2.5, alignItems: 'center' }}>
            <Skeleton variant="text" width={130} height={46} />
            <Skeleton variant="text" width={82} height={32} />
            <Skeleton variant="rounded" width={110} height={26} />
          </Stack>

          <Skeleton variant="text" height={22} sx={{ width: '100%' }} />
          <Skeleton variant="text" height={22} sx={{ width: '100%' }} />
          <Skeleton variant="text" height={22} sx={{ width: '75%' }} />

          <Stack direction="row" spacing={2} sx={{ mt: 3.5 }}>
            <Skeleton variant="rounded" width={132} height={48} sx={{ borderRadius: 999 }} />
            <Skeleton variant="rounded" height={48} sx={{ flex: 1, borderRadius: 999 }} />
          </Stack>

          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <Skeleton variant="text" width={140} height={22} />
            <Skeleton variant="text" width={120} height={22} />
            <Skeleton variant="text" width={110} height={22} />
          </Stack>

          <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
            <Skeleton variant="rounded" width={72} height={28} />
            <Skeleton variant="rounded" width={72} height={28} />
            <Skeleton variant="rounded" width={72} height={28} />
          </Stack>
        </Grid>
      </Grid>

      <Skeleton variant="text" height={36} width={180} sx={{ mt: 6, mb: 3 }} />
      <Grid container spacing={2}>
        {[0, 1].map((i) => (
          <Grid size={{ xs: 12, md: 6 }} key={i}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ display: 'flex', gap: 2 }}>
                <Skeleton variant="circular" width={44} height={44} />
                <Box sx={{ flex: 1 }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Skeleton variant="text" width={130} height={24} />
                    <Skeleton variant="rounded" width={90} height={20} />
                  </Stack>
                  <Skeleton variant="text" width={160} height={18} sx={{ mt: 0.5 }} />
                  <Skeleton variant="text" width="90%" sx={{ mt: 1 }} />
                  <Skeleton variant="text" width="70%" />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Skeleton variant="text" height={36} width={220} sx={{ mt: 6, mb: 3 }} />
      <Grid container spacing={2.5}>
        {[0, 1, 2, 3].map((i) => (
          <Grid key={i} size={{ xs: 6, sm: 6, md: 3 }}>
            <Card sx={{ height: '100%' }}>
              <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 0 }} />
              <CardContent>
                <Skeleton variant="text" height={26} />
                <Skeleton variant="rounded" width={100} height={20} sx={{ mt: 0.5 }} />
                <Skeleton variant="text" width="45%" height={30} sx={{ mt: 1 }} />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}