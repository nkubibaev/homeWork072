import { create } from "zustand";
import axiosApi from "../api/axiosApi";
import type { DishWithId, DishesList } from "../types";

interface DishesState {
    dishes: DishWithId[];
    loading: boolean;
    fetchDishes: () => Promise<void>;
}

const useDishesStore = create<DishesState>((set) => ({
    dishes: [],
    loading: false,

    fetchDishes: async () => {
        set({ loading: true });

        try {
            const { data } = await axiosApi<DishesList | null>("/dishes.json");

            const dishesList: DishWithId[] = data
                ? Object.keys(data).map((id) => ({
                    id,
                    ...data[id],
                }))
                : [];

            set({ dishes: dishesList });
        } finally {
            set({ loading: false });
        }
    },
}));

export default useDishesStore;