import { createSelector } from '@reduxjs/toolkit'

export const selectProducts = (state) => state.products.items
export const selectCategories = (state) => state.products.categories
export const selectFilters = (state) => state.filters
export const selectFavoritesIds = (state) => state.favorites.ids
export const selectProductById = (id) => (state) => state.products.byId[id]

export const selectVisibleProducts = createSelector(
  [selectProducts, selectFilters],
  (products, { searchTerm, selectedCategory, sortBy }) => {
    let list = products

    if (selectedCategory !== 'all') {
      list = list.filter(p => p.category === selectedCategory)
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase()
      list = list.filter(p => p.title.toLowerCase().includes(q))
    }
    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price)
    }
    return list
  }
)