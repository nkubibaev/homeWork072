import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Typography,
} from "@mui/material";
import type { CartItem } from "../../types";
import { DELIVERY_PRICE } from "../../constants";

interface Props {
    open: boolean;
    cartItems: CartItem[];
    totalPrice: number;
    ordering: boolean;
    onClose: () => void;
    onDelete: (id: string) => void;
    onOrder: () => void;
}

const CheckoutModal = ({
                           open,
                           cartItems,
                           totalPrice,
                           ordering,
                           onClose,
                           onDelete,
                           onOrder,
                       }: Props) => {
    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Your order</DialogTitle>

            <DialogContent>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {cartItems.map((item) => (
                        <Box
                            key={item.id}
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: 2,
                            }}
                        >
                            <Box>
                                <Typography sx={{ fontWeight: 700 }}>
                                    {item.title}
                                </Typography>

                                <Typography color="text.secondary">
                                    x{item.amount} — {item.price * item.amount} KGS
                                </Typography>
                            </Box>

                            <Button
                                color="error"
                                variant="outlined"
                                disabled={ordering}
                                onClick={() => onDelete(item.id)}
                            >
                                Delete
                            </Button>
                        </Box>
                    ))}
                </Box>

                <Divider sx={{ my: 2 }} />

                <Typography>
                    Delivery: <b>{DELIVERY_PRICE} KGS</b>
                </Typography>

                <Typography variant="h6" sx={{ mt: 1, fontWeight: 700 }}>
                    Total: {totalPrice + DELIVERY_PRICE} KGS
                </Typography>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose} disabled={ordering}>
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    disabled={!cartItems.length || ordering}
                    onClick={onOrder}
                >
                    {ordering ? "Ordering..." : "Order"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CheckoutModal;