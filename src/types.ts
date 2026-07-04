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

export interface CartItem extends DishWithId {
    amount: number;
}

export interface Cart {
    [id: string]: CartItem;
}

export interface Order {
    [dishId: string]: number;
}