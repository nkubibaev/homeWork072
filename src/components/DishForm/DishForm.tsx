import { Box, Button, TextField } from "@mui/material";
import { type ChangeEvent, type SubmitEvent, useState } from "react";
import type { Dish } from "../../types";

const emptyDish: Dish = {
    title: "",
    price: 0,
    image: "",
};

const DishForm = () => {
    const [dish, setDish] = useState<Dish>(emptyDish);

    const changeDish = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setDish((prevState) => ({
            ...prevState,
            [name]: name === "price" ? Number(value) : value,
        }));
    };

    const submitForm = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log(dish);
    };

    return (
        <Box component="form" onSubmit={submitForm}>
            <TextField
                fullWidth
                required
                label="Title"
                name="title"
                value={dish.title}
                onChange={changeDish}
                sx={{ mb: 2 }}
            />

            <TextField
                fullWidth
                required
                type="number"
                label="Price"
                name="price"
                value={dish.price}
                onChange={changeDish}
                sx={{ mb: 2 }}
            />

            <TextField
                fullWidth
                required
                label="Image"
                name="image"
                value={dish.image}
                onChange={changeDish}
                sx={{ mb: 3 }}
            />

            <Button type="submit" variant="contained">
                Add
            </Button>
        </Box>
    );
};

export default DishForm;