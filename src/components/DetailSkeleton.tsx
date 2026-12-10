import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Skeleton from "@mui/material/Skeleton";

export default function DetailSkeleton() {
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Skeleton variant="rounded" width={110} height={34} sx={{ mb: 3 }} />

            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Skeleton variant="rounded" height={450} sx={{ width: '100%' }} />
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        {[0, 1, 2, 3].map(i => (
                            <Skeleton key={i} variant="rounded" height={90} sx={{ flex: 1 }} />
                        ))}
                    </Stack>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Skeleton variant="rounded" width={90} height={26} />
                    <Skeleton variant="text" height={48} sx={{ width: '100%', mt: 1.5 }} />
                    <Skeleton variant="text" height={28} sx={{ width: '45%' }} />

                    <Stack direction="row" spacing={1} sx={{ my: 2, alignItems: 'center' }}>
                        <Skeleton variant="rounded" width={120} height={22} />
                        <Skeleton variant="text" width={50} height={22} />
                        <Skeleton variant="text" width={80} height={22} />
                    </Stack>

                    <Skeleton variant="rounded" height={1} sx={{ width: '100%', my: 2 }} />

                    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                        <Skeleton variant="text" width={110} height={44} />
                        <Skeleton variant="text" width={70} height={30} />
                        <Skeleton variant="rounded" width={60} height={26} />
                    </Stack>

                    <Skeleton variant="text" height={22} sx={{ width: '100%', mt: 2 }} />
                    <Skeleton variant="text" height={22} sx={{ width: '100%' }} />
                    <Skeleton variant="text" height={22} sx={{ width: '75%' }} />

                    <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                        <Skeleton variant="rounded" width={90} height={48} />
                        <Skeleton variant="rounded" height={48} sx={{ flex: 1 }} />
                    </Stack>

                    <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
                        <Skeleton variant="rounded" width={70} height={28} />
                        <Skeleton variant="rounded" width={70} height={28} />
                        <Skeleton variant="rounded" width={70} height={28} />
                    </Stack>
                </Grid>
            </Grid>

            <Skeleton variant="text" height={36} width={180} sx={{ mt: 6, mb: 2 }} />
            <Stack spacing={2}>
                {[0, 1, 2].map(i => (
                    <Box key={i} sx={{ display: 'flex', gap: 2 }}>
                        <Skeleton variant="circular" width={44} height={44} />
                        <Box sx={{ flex: 1 }}>
                            <Skeleton variant="text" width={180} height={24} />
                            <Skeleton variant="text" width="90%" />
                            <Skeleton variant="text" width="70%" />
                        </Box>
                    </Box>
                ))}
            </Stack>

            <Skeleton variant="text" height={36} width={220} sx={{ mt: 6, mb: 2 }} />
            <Grid container spacing={2}>
                {[0, 1, 2, 3].map(i => (
                    <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}>
                        <Skeleton variant="rounded" height={180} sx={{ width: '100%' }} />
                        <Skeleton variant="text" height={26} sx={{ mt: 1 }} />
                        <Skeleton variant="text" width="50%" />
                    </Grid>
                ))}
            </Grid>
        </Container>
    )
}