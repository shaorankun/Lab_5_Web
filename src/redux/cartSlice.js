import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    totalAmount: 0,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItem(state, action) {
            const newItem = action.payload; // expect { id, price, name }
            const existingItem = state.items.find((item) => item.id === newItem.id);

            state.totalAmount += newItem.price;

            if (!existingItem) {
                state.items.push({
                    id: newItem.id,
                    price: newItem.price,
                    quantity: 1,
                    name: newItem.name,
                });
            } else {
                existingItem.quantity++;
            }
        },
        removeItem(state, action) {
            const id = action.payload;
            const existingItem = state.items.find((item) => item.id === id);

            if (existingItem) {
                state.totalAmount -= existingItem.price;
                if (existingItem.quantity === 1) {
                    state.items = state.items.filter((item) => item.id !== id);
                } else {
                    existingItem.quantity--;
                }
            }
        },
        clearCart(state) {
            state.items = [];
            state.totalAmount = 0;
        },
    },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;

// Base selector
const selectTotalAmount = (state) => state.cart.totalAmount;

// Challenge: Memoized Selector for Tax (10%)
export const selectCartTax = createSelector(
    [selectTotalAmount],
    (totalAmount) => totalAmount * 0.1
);

export default cartSlice.reducer;