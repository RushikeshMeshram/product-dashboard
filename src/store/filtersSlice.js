import { createSlice } from '@reduxjs/toolkit'

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    searchTerm: '',
    selectedCategory: 'all',
    sortBy: 'none', // 'price-asc' | 'price-desc' | 'none'
  },
  reducers: {
    setSearchTerm: (state, action) => { state.searchTerm = action.payload },
    setSelectedCategory: (state, action) => { state.selectedCategory = action.payload },
    setSortBy: (state, action) => { state.sortBy = action.payload },
    resetFilters: (state) => {
      state.searchTerm = ''
      state.selectedCategory = 'all'
      state.sortBy = 'none'
    },
  },
})
export const { setSearchTerm, setSelectedCategory, setSortBy, resetFilters } = filtersSlice.actions
export default filtersSlice.reducer