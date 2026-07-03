import { Box, Button, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

const DishesPage = () => {
    return (
        <Box>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    Dishes
                </Typography>

                <Button component={NavLink} to="/admin/dishes/new" variant="contained">
                    Add new dish
                </Button>
            </Box>

            <Typography color="text.secondary">
                Здесь будет список блюд.
            </Typography>
        </Box>
    );
};

export default DishesPage;