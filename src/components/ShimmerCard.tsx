import Grid from "@mui/material/Grid"
import Skeleton from "@mui/material/Skeleton"

export default function ShimmerCard() {
    return <Grid container spacing={2} sx={{ width: '100%' }} >
        {
            Array.from({ length: 12 }).map((_, i) => {
                return <Grid size={{ xs: 6, md: 4, sm: 3 }} key={i} sx={{ height: '440px' }}>
                    <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 3 }} />
                    <Skeleton variant="text" sx={{ mt: 1 }} />
                    <Skeleton variant="text" width="80%" />
                    <Skeleton variant="text" width="50%" />
                    <Skeleton variant="text" width="80%" height={60} sx={{ marginInline: 'auto' }} />
                </Grid>
            })
        }
    </Grid>
}