import { useEffect } from "react";
import {
    AppBar,
    Box,
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Container,
    Toolbar,
    Typography,
} from "@mui/material";
import useDishesStore from "../../store/dishesStore";
import Spinner from "../../components/Spinner/Spinner";

const HomePage = () => {
    const { dishes, loading, fetchDishes } = useDishesStore();

    useEffect(() => {
        void fetchDishes();
    }, [fetchDishes]);

    return (
        <Box>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                        Turtle Pizza
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="sm" sx={{ py: 4 }}>
                <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                    Menu
                </Typography>

                {loading ? (
                    <Spinner />
                ) : (
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        {dishes.map((dish) => (
                            <Card key={dish.id}>
                                <CardActionArea>
                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                        <CardMedia
                                            component="img"
                                            image={dish.image}
                                            alt={dish.title}
                                            sx={{
                                                width: 120,
                                                height: 100,
                                                objectFit: "cover",
                                            }}
                                        />

                                        <CardContent sx={{ flexGrow: 1 }}>
                                            <Typography
                                                variant="h6"
                                                sx={{ fontWeight: 700 }}
                                            >
                                                {dish.title}
                                            </Typography>

                                            <Typography color="text.secondary">
                                                {dish.price} KGS
                                            </Typography>
                                        </CardContent>
                                    </Box>
                                </CardActionArea>
                            </Card>
                        ))}

                        {!dishes.length && (
                            <Typography color="text.secondary">
                                Menu is still empty.
                            </Typography>
                        )}
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default HomePage;