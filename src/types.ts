export interface Dish {
    title: string;
    price: number;
    image: string;
}

export interface DishWithId extends Dish {
    id: string;
}

export interface DishesList {
    [id: string]: Dish;
}