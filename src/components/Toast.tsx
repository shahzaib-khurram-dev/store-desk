import { Box, Snackbar } from "@mui/material";
import { useState } from "react";

export default function Toast({ message }) {

    return <Box sx={{ width: 500 }}>
        <Snackbar
            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            open={true}
            autoHideDuration={4000}
            message={message}
        />
    </Box>
}