import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../api/client'

export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async () => (await api.get('/products')).data
)

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async () => (await api.get('/products/categories')).data
)

export const fetchProductById = createAsyncThunk(
  'products/fetchById',
  async (id) => (await api.get(`/products/${id}`)).data
)

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    categories: [],
    byId: {},      // cache for detail
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.status = 'loading' })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload
        state.status = 'succeeded'
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.byId[action.payload.id] = action.payload
      })
  },
})
export default productsSlice.reducer