import {Box, Paper, Typography} from "@mui/material";
import DishForm from "../../../components/DishForm/DishForm.tsx";

const DishFormPage = () => {
    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                Add new dish
            </Typography>

            <Paper sx={{ p: 3, maxWidth: 600 }}>
                <DishForm />
            </Paper>
        </Box>
    );
};

export default DishFormPage;