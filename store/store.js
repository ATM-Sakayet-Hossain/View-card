import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../store/products/productSlice"
import cartReducer from "../store/carts/cartSlice"


const store = configureStore({
    reducer: {
        products: productReducer,
        carts: cartReducer
    },
})

export default store;