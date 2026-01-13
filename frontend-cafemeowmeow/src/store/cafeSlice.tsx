// 1) Import
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import type { RootState } from './index';
// 2) กำหนด DataType สำหรับ Cafe
// 2.1) Cafe Interface
export interface Cafe {
    id: number;
    food: string;
    price: number;
    imageUrl: string;
}
// 2.2) Cafe State // State ของคาเฟ่
interface CafeState {
    cafes: Cafe[];
    loading: boolean;
    error: string | null;
}
// 2.3) State เริ่มต้นของ cafe
const initialState: CafeState = {
    cafes: [],
    loading: false,
    error: null,
};
// 2.4) Base URL สำหรับ API
const API_URL = 'http://localhost:3000/cafes';
// 2.5) ฟังก์ชัน Async Thunks สำหรับ API calls (ใช้ Axios GET POST PUT DELETE)
// Fetch cafe อ่านข้อมูลcafe
export const fetchCafes = createAsyncThunk('cafees/fetchCafes', async () => {
    const response = await axios.get<Cafe[]>(API_URL);
    return response.data;
});
// Add newcafe
export const addCafe = createAsyncThunk('cafes/addCafe', async (newMenu: {
    food: string;
    imageUrl: string;
    price: number
}) => {
    const response = await axios.post<Cafe>(API_URL, newMenu);
    return response.data;
});
// อัพเดทcafe
export const updateCafe = createAsyncThunk('cafes/updateCafe', async (updateCafe: Cafe) => {
    const response = await axios.put<Cafe>(`${API_URL}/${updateCafe.id}`, updateCafe);
    return response.data;
});
// ลบcafe
export const deleteCafe = createAsyncThunk('cafes/deleteCafe', async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
});
// 3) สร้าง Slice
// Redux Slice
const CafeSlice = createSlice({
    name: 'cafes',
    initialState,
    reducers: {},  // ผู้จัดการ
    extraReducers: (builder) => {
        builder
            // Fetch cafe
            .addCase(fetchCafes.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchCafes.fulfilled, (state, action: PayloadAction<Cafe[]>) => {
                state.loading = false;
                state.cafes = action.payload;
            })
            .addCase(fetchCafes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch books';
            })
            // Add cafe
            .addCase(addCafe.fulfilled, (state, action: PayloadAction<Cafe>) => {
                state.cafes.push(action.payload);
            })
            // Update cafe
            .addCase(updateCafe.fulfilled, (state, action: PayloadAction<Cafe>) => {
                const index = state.cafes.findIndex(cafe => cafe.id === action.payload.id);
                if (index !== -1) {
                    state.cafes[index] = action.payload;
                }
            })
            // Delete cafe
            .addCase(deleteCafe.fulfilled, (state, action: PayloadAction<number>) => {
                state.cafes = state.cafes.filter(cafe => cafe.id !== action.payload);
            });
    },
});
// 4) Export
export default CafeSlice.reducer;
// Selectors
export const selectCafes = (state: RootState) => state.cafes.cafes;
export const selectLoading = (state: RootState) => state.cafes.loading;
export const selectError = (state: RootState) => state.cafes.error;