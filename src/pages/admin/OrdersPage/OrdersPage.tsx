import { Box, Typography } from "@mui/material";

const OrdersPage = () => {
    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                Orders
            </Typography>

            <Typography color="text.secondary">
                Здесь будет список заказов.
            </Typography>
        </Box>
    );
};

export default OrdersPage;