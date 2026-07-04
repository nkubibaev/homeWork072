import { useEffect } from "react";
import { Box, Button, Card, CardContent, Divider, Typography } from "@mui/material";
import useOrdersStore from "../../../store/ordersStore";
import useDishesStore from "../../../store/dishesStore";
import Spinner from "../../../components/Spinner/Spinner";
import { DELIVERY_PRICE } from "../../../constants";

const OrdersPage = () => {
    const { orders, loading: ordersLoading, fetchOrders } = useOrdersStore();
    const { dishes, loading: dishesLoading, fetchDishes } = useDishesStore();

    useEffect(() => {
        void fetchOrders();
        void fetchDishes();
    }, [fetchOrders, fetchDishes]);

    const loading = ordersLoading || dishesLoading;

    if (loading) {
        return <Spinner />;
    }

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                Orders
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {orders.map((order) => {
                    let total = 0;

                    return (
                        <Card key={order.id}>
                            <CardContent>
                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                                    Order
                                </Typography>

                                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                                    {Object.keys(order.dishes).map((dishId) => {
                                        const dish = dishes.find((item) => item.id === dishId);

                                        if (!dish) {
                                            return null;
                                        }

                                        const amount = order.dishes[dishId];
                                        const price = dish.price * amount;

                                        total += price;

                                        return (
                                            <Box
                                                key={dishId}
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                }}
                                            >
                                                <Typography>
                                                    {amount} x {dish.title}
                                                </Typography>

                                                <Typography>
                                                    {price} KGS
                                                </Typography>
                                            </Box>
                                        );
                                    })}
                                </Box>

                                <Divider sx={{ my: 2 }} />

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        mb: 1,
                                    }}
                                >
                                    <Typography>
                                        Delivery
                                    </Typography>

                                    <Typography>
                                        {DELIVERY_PRICE} KGS
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                    }}
                                >
                                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                        Total: {total + DELIVERY_PRICE} KGS
                                    </Typography>

                                    <Button variant="contained">
                                        Complete order
                                    </Button>
                                </Box>
                            </CardContent>
                        </Card>
                    );
                })}

                {!orders.length && (
                    <Typography color="text.secondary">
                        Orders empty.
                    </Typography>
                )}
            </Box>
        </Box>
    );
};

export default OrdersPage;