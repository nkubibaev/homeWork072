import { create } from "zustand";
import type { Cart, CartItem, DishWithId, Order } from "../types";

interface CartState {
    cart: Cart;
    addDish: (dish: DishWithId) => void;
    removeDish: (id: string) => void;
    clearCart: () => void;
    getCartItems: () => CartItem[];
    getTotalPrice: () => number;
    createOrder: () => Order;
}

const useCartStore = create<CartState>((set, get) => ({
    cart: {},

    addDish: (dish) => {
        set((state) => {
            const cartCopy = { ...state.cart };
            const existingDish = cartCopy[dish.id];

            if (existingDish) {
                cartCopy[dish.id] = {
                    ...existingDish,
                    amount: existingDish.amount + 1,
                };
            } else {
                cartCopy[dish.id] = {
                    ...dish,
                    amount: 1,
                };
            }

            return { cart: cartCopy };
        });
    },

    removeDish: (id) => {
        set((state) => {
            const cartCopy = { ...state.cart };
            const existingDish = cartCopy[id];

            if (!existingDish) {
                return { cart: cartCopy };
            }

            if (existingDish.amount === 1) {
                delete cartCopy[id];
            } else {
                cartCopy[id] = {
                    ...existingDish,
                    amount: existingDish.amount - 1,
                };
            }

            return { cart: cartCopy };
        });
    },

    clearCart: () => {
        set({ cart: {} });
    },

    getCartItems: () => {
        return Object.values(get().cart);
    },

    getTotalPrice: () => {
        return Object.values(get().cart).reduce((sum, item) => {
            return sum + item.price * item.amount;
        }, 0);
    },

    createOrder: () => {
        const order: Order = {};

        Object.values(get().cart).forEach((item) => {
            order[item.id] = item.amount;
        });

        return order;
    },
}));

export default useCartStore;