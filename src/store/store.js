import { configureStore } from '@reduxjs/toolkit'
import productsReducer from './productsSlice.js'
// import productsReducer from ""
import filtersReducer from './filtersSlice.js'
import favoritesReducer from './favoritesSlice.js'

export const store = configureStore({
  reducer: {
    products: productsReducer,
    filters: filtersReducer,
    favorites: favoritesReducer,
  },
})