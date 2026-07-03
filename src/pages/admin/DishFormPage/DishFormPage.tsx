import { Box, Typography } from "@mui/material";

const DishFormPage = () => {
    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                Add new dish
            </Typography>

            <Typography color="text.secondary">
                Здесь будет форма добавления блюда.
            </Typography>
        </Box>
    );
};

export default DishFormPage;