import { useEffect } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import DishForm from "../../../components/DishForm/DishForm";
import useDishesStore from "../../../store/dishesStore";
import type { Dish } from "../../../types";
import Spinner from "../../../components/Spinner/Spinner";

interface Props {
    isEdit?: boolean;
}

const DishFormPage = ({ isEdit = false }: Props) => {
    const navigate = useNavigate();
    const { id } = useParams();

    const {
        createDish,
        updateDish,
        fetchOneDish,
        oneDish,
        loading,
        saving,
    } = useDishesStore();

    useEffect(() => {
        if (isEdit && id) {
            void fetchOneDish(id);
        }
    }, [isEdit, id, fetchOneDish]);

    const submitDish = async (dish: Dish) => {
        if (isEdit && id) {
            await updateDish(id, dish);
        } else {
            await createDish(dish);
        }

        navigate("/admin/dishes");
    };

    if (isEdit && loading) {
        return <Spinner />;
    }

    if (isEdit && !oneDish) {
        return (
            <Typography color="text.secondary">
                Dish not found.
            </Typography>
        );
    }

    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
                {isEdit ? "Edit dish" : "Add new dish"}
            </Typography>

            <Paper sx={{ p: 3, maxWidth: 600 }}>
                <DishForm
                    onSubmit={submitDish}
                    isSaving={saving}
                    initialDish={oneDish || undefined}
                    isEdit={isEdit}
                />
            </Paper>
        </Box>
    );
};

export default DishFormPage;