import { Box, Button, Typography } from "@mui/material";
import OBR from "@owlbear-rodeo/sdk";
import { useCallback } from "react";
import { MAP_MODAL } from "./MapPage";

export function MainPage() {
    const openModal = useCallback(() => {
        OBR.modal.open(MAP_MODAL);
    }, []);

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h4">Hello world!</Typography>
            <Box sx={{ p: 1 }} />
            <Button variant="outlined" onClick={openModal}>Open Modal</Button>
        </Box>
    );
}
