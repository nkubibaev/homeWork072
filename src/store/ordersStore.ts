import { create } from "zustand";
import axiosApi from "../api/axiosApi";
import type { Order, OrdersList, OrderWithId } from "../types";

interface OrdersState {
    orders: OrderWithId[];
    loading: boolean;
    ordering: boolean;
    fetchOrders: () => Promise<void>;
    createOrder: (order: Order) => Promise<void>;
}

const useOrdersStore = create<OrdersState>((set) => ({
    orders: [],
    loading: false,
    ordering: false,

    fetchOrders: async () => {
        set({ loading: true });

        try {
            const { data } = await axiosApi.get<OrdersList | null>("/orders.json");

            const ordersList: OrderWithId[] = data
                ? Object.keys(data).map((id) => ({
                    id,
                    dishes: data[id],
                }))
                : [];

            set({ orders: ordersList });
        } finally {
            set({ loading: false });
        }
    },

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