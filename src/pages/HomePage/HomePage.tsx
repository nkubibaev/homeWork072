import { useEffect, useState } from "react";
import {
    AppBar,
    Box,
    Button,
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Container,
    Paper,
    Toolbar,
    Typography,
} from "@mui/material";
import useDishesStore from "../../store/dishesStore";
import Spinner from "../../components/Spinner/Spinner";
import useCartStore from "../../store/cartStore";
import CheckoutModal from "../../components/CheckoutModal/CheckoutModal";
import useOrdersStore from "../../store/ordersStore";

const HomePage = () => {
    const { dishes, loading, fetchDishes } = useDishesStore();

    const {
        addDish,
        removeDish,
        clearCart,
        getCartItems,
        getTotalPrice,
        createOrder,
    } = useCartStore();

    const { ordering, createOrder: sendOrder } = useOrdersStore();

    const [modalOpen, setModalOpen] = useState(false);

    const cartItems = getCartItems();
    const totalPrice = getTotalPrice();

    useEffect(() => {
        void fetchDishes();
    }, [fetchDishes]);

    const openModal = () => {
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
    };

    const orderPizza = async () => {
        const order = createOrder();

        await sendOrder(order);

        clearCart();
        closeModal();
    };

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
                                <CardActionArea onClick={() => addDish(dish)}>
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
                                Menu is still empty
                            </Typography>
                        )}
                    </Box>
                )}

                <Paper
                    sx={{
                        mt: 3,
                        p: 2,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <Typography sx={{ fontWeight: 700 }}>
                        Order total: {totalPrice} KGS
                    </Typography>

                    <Button
                        variant="contained"
                        disabled={!cartItems.length}
                        onClick={openModal}
                    >
                        Checkout
                    </Button>
                </Paper>
            </Container>

            <CheckoutModal
                open={modalOpen}
                cartItems={cartItems}
                totalPrice={totalPrice}
                ordering={ordering}
                onClose={closeModal}
                onDelete={removeDish}
                onOrder={() => void orderPizza()}
            />
        </Box>
    );
};

export default HomePage;