import { configureStore } from '@reduxjs/toolkit';
import CafeReducer from './cafeSlice'; // น่าจะหมายถึง cafeReducer (ตัวพิมพ์ใหญ่ไม่น่ามีปัญหา ถ้าในไฟล์ slice เป็น export default)
import CartReducer from './cartSlice'; // ✅ เปลี่ยนชื่อ Import ให้สอดคล้อง
// ⚠️ หมายเหตุ: cartSlice.ts export default เป็น cartSlice.reducer อยู่แล้ว

const store = configureStore({
    reducer: {
        cafes: CafeReducer, 
        cart: CartReducer, 
    },
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;