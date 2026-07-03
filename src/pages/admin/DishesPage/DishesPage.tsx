import { useEffect } from "react";
import { Box, Button, Card, CardContent, CardMedia, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import useDishesStore from "../../../store/dishesStore";
import Spinner from "../../../components/Spinner/Spinner";

const DishesPage = () => {
    const { dishes, loading, fetchDishes } = useDishesStore();

    useEffect(() => {
        void fetchDishes();
    }, [fetchDishes]);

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

            {loading ? (
                <Spinner />
            ) : (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {dishes.map((dish) => (
                        <Card key={dish.id} sx={{ display: "flex", alignItems: "center" }}>
                            <CardMedia
                                component="img"
                                image={dish.image}
                                alt={dish.title}
                                sx={{ width: 130, height: 100, objectFit: "cover" }}
                            />

                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                    {dish.title}
                                </Typography>

                                <Typography color="text.secondary">
                                    {dish.price} KGS
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}

                    {!dishes.length && (
                        <Typography color="text.secondary">
                            Dishes empty!
                        </Typography>
                    )}
                </Box>
            )}
        </Box>
    );
};

export default DishesPage;