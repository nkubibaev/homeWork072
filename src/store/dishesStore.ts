import { create } from "zustand";
import axiosApi from "../api/axiosApi";
import type { Dish, DishWithId, DishesList } from "../types";

interface DishesState {
    dishes: DishWithId[];
    oneDish: Dish | null;
    loading: boolean;
    saving: boolean;
    deleting: string | false;
    fetchDishes: () => Promise<void>;
    fetchOneDish: (id: string) => Promise<void>;
    createDish: (dish: Dish) => Promise<void>;
    updateDish: (id: string, dish: Dish) => Promise<void>;
    deleteDish: (id: string) => Promise<void>;
}

const useDishesStore = create<DishesState>((set, get) => ({
    dishes: [],
    oneDish: null,
    loading: false,
    saving: false,
    deleting: false,

    fetchDishes: async () => {
        set({ loading: true });

        try {
            const { data } = await axiosApi.get<DishesList | null>("/dishes.json");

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

    fetchOneDish: async (id) => {
        set({ loading: true, oneDish: null });

        try {
            const { data } = await axiosApi.get<Dish | null>(`/dishes/${id}.json`);
            set({ oneDish: data });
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

    updateDish: async (id, dish) => {
        set({ saving: true });

        try {
            await axiosApi.put(`/dishes/${id}.json`, dish);
        } finally {
            set({ saving: false });
        }
    },

    deleteDish: async (id) => {
        set({ deleting: id });

        try {
            await axiosApi.delete(`/dishes/${id}.json`);

            set({
                dishes: get().dishes.filter((dish) => dish.id !== id),
            });
        } finally {
            set({ deleting: false });
        }
    },
}));

export default useDishesStore;