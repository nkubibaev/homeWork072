import { AppBar, Box, Container, Toolbar, Typography } from "@mui/material";

const HomePage = () => {
    return (
        <Box>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                        Aibaan Pizza
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="sm" sx={{ py: 4 }}>
                <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>
                    Menu
                </Typography>

                <Typography color="text.secondary">
                    Здесь будет список пицц для клиента.
                </Typography>
            </Container>
        </Box>
    );
};

export default HomePage;