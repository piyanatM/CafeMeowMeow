// src/store/cartSlice.ts

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
// 💡 แก้ไขพาธ: สมมติว่าไฟล์ Type Cafe ถูก Export จาก './cafeSlice'
import { type Cafe } from './cafeSlice'; 
import type { RootState } from './index'; // อ้างอิง RootState จาก store หลัก

// --- Type ที่อิงตาม Backend Entity ---

// Type สำหรับสินค้าในตะกร้า
export interface CartItem extends Cafe {
    quantity: number;
}
// Type สำหรับรายการ Order ที่ Backend ตอบกลับมา
export interface OrderItem {
    food: string;
    price: number;
    quantity: number;
}
export interface Order {
    id: number;
    total: number;
    timestamp: string; 
    items: OrderItem[];
}

// Type สำหรับสถานะตะกร้าสินค้า
interface CartState {
    items: CartItem[];
    checkoutLoading: boolean;
    checkoutError: string | null;
    lastOrder: Order | null;
}

const initialCartState: CartState = {
    items: [],
    checkoutLoading: false,
    checkoutError: null,
    lastOrder: null,
};

const API_ORDER_URL = 'http://localhost:3000/orders';

// 🚀 Async Thunk สำหรับการชำระเงิน (Checkout)
export const checkoutCart = createAsyncThunk<Order, CartItem[]>(
    'cart/checkoutCart',
    async (cartItems, { dispatch }) => {
        
        const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

        const orderItems: OrderItem[] = cartItems.map(item => ({
            food: item.food,
            price: item.price,
            quantity: item.quantity
        }));
        
        const orderData = {
            items: orderItems,
            total: total,
        };

        const response = await axios.post<Order>(API_ORDER_URL, orderData);
        
        dispatch(cartSlice.actions.clearCart()); 

        return response.data;
    }
);


const cartSlice = createSlice({
    name: 'cart',
    initialState: initialCartState,
    reducers: {
        // Reducers สำหรับการจัดการตะกร้าสินค้า (ต้องเพิ่มเข้ามาเพื่อความสมบูรณ์)
        addToCart: (state, action: PayloadAction<Cafe>) => {
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ ...action.payload, quantity: 1 });
            }
        },
        increaseQuantity: (state, action: PayloadAction<number>) => {
            const item = state.items.find(item => item.id === action.payload);
            if (item) item.quantity += 1;
        },
        decreaseQuantity: (state, action: PayloadAction<number>) => {
            const item = state.items.find(item => item.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            } else if (item && item.quantity === 1) {
                state.items = state.items.filter(i => i.id !== action.payload);
            }
        },
        removeFromCart: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        },
        clearCart: (state) => {
            state.items = [];
            state.checkoutError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(checkoutCart.pending, (state) => {
                state.checkoutLoading = true;
                state.checkoutError = null;
            })
            .addCase(checkoutCart.fulfilled, (state, action: PayloadAction<Order>) => {
                state.checkoutLoading = false;
                state.lastOrder = action.payload;
            })
            .addCase(checkoutCart.rejected, (state, action) => {
                state.checkoutLoading = false;
                state.checkoutError = action.error.message || 'Checkout failed due to network or server error.'; 
            });
    },
});

export const { addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = cartSlice.actions;

// 🌟 Selectors ที่จำเป็นสำหรับการใช้งานใน Component
export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartTotal = (state: RootState) => 
    state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const selectCheckoutLoading = (state: RootState) => state.cart.checkoutLoading;
export const selectLastOrder = (state: RootState) => state.cart.lastOrder; // ใช้แสดงหน้า Checkout

export default cartSlice.reducer;