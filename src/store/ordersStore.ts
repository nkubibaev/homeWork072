import { create } from "zustand";
import axiosApi from "../api/axiosApi";
import type { Order } from "../types";

interface OrdersState {
    ordering: boolean;
    createOrder: (order: Order) => Promise<void>;
}

const useOrdersStore = create<OrdersState>((set) => ({
    ordering: false,

    createOrder: async (order) => {
        set({ ordering: true });

        try {
            await axiosApi.post("/orders.json", order);
        } finally {
            set({ ordering: false });
        }
    },
}));

export default useOrdersStore;