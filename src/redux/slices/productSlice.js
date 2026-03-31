import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const BASE_URL = 'https://dummyjson.com/products';

// Async thunk for products
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ limit = 12, skip = 0, category = '' }, { rejectWithValue }) => {
    try {
      const url = category 
        ? `${BASE_URL}/category/${category}?limit=${limit}&skip=${skip}`
        : `${BASE_URL}?limit=${limit}&skip=${skip}`;
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message || 'Failed to fetch products');
    }
  }
);

// Fetch categories for filtering
export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/category-list`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message || 'Failed to fetch categories');
    }
  }
);

const initialState = {
  items: [],
  categories: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  total: 0,
  limit: 12,
  skip: 0,
  currentCategory: '',
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.currentCategory = action.payload;
      state.skip = 0; // Reset pagination
    },
    setSkip: (state, action) => {
      state.skip = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export const { setCategory, setSkip } = productSlice.actions;
export default productSlice.reducer;
