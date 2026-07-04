import { Box, Button, Container, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

const NotFoundPage = () => {
    return (
        <Container maxWidth="sm">
            <Box sx={{ textAlign: "center", py: 8 }}>
                <Typography variant="h2" sx={{ fontWeight: 700, mb: 2 }}>
                    404
                </Typography>

                <Typography variant="h5" sx={{ mb: 2 }}>
                    Page not found
                </Typography>

                <Typography color="text.secondary" sx={{ mb: 4 }}>
                    Такой страницы не существует.
                </Typography>

                <Button component={NavLink} to="/" variant="contained">
                    Go home
                </Button>
            </Box>
        </Container>
    );
};

export default NotFoundPage;