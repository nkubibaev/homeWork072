import { Box, Paper, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import DishForm from "../../../components/DishForm/DishForm";
import useDishesStore from "../../../store/dishesStore";
import type { Dish } from "../../../types";

const DishFormPage = () => {
    const navigate = useNavigate();
    const { createDish, saving } = useDishesStore();

    const submitDish = async (dish: Dish) => {
        await createDish(dish);
        navigate("/admin/dishes");
    };

    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
                Add new dish
            </Typography>

            <Paper sx={{ p: 3, maxWidth: 600 }}>
                <DishForm onSubmit={submitDish} isSaving={saving} />
            </Paper>
        </Box>
    );
};

export default DishFormPage;