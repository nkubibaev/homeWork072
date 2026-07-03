import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import { NavLink, Outlet } from "react-router-dom";

const AdminLayout = () => {
    return (
        <Box>
            <AppBar position="static" color="inherit" elevation={1}>
                <Toolbar>
                    <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 700 }}>
                        Aibaan Pizza Admin
                    </Typography>

                    <Button component={NavLink} to="/admin/dishes" color="inherit">
                        Dishes
                    </Button>

                    <Button component={NavLink} to="/admin/orders" color="inherit">
                        Orders
                    </Button>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Outlet />
            </Container>
        </Box>
    );
};

export default AdminLayout;