import { create } from "zustand";
import axiosApi from "../api/axiosApi";
import type { Dish, DishWithId, DishesList } from "../types";

interface DishesState {
    dishes: DishWithId[];
    loading: boolean;
    saving: boolean;
    fetchDishes: () => Promise<void>;
    createDish: (dish: Dish) => Promise<void>;
}

const useDishesStore = create<DishesState>((set) => ({
    dishes: [],
    loading: false,
    saving: false,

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

    createDish: async (dish) => {
        set({ saving: true });

        try {
            await axiosApi.post("/dishes.json", dish);
        } finally {
            set({ saving: false });
        }
    },
}));

export default useDishesStore;