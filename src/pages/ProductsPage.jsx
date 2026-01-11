import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { fetchProducts, fetchCategories } from '../store/productsSlice'
import { selectVisibleProducts, selectCategories } from '../store/selectors'
import { setSearchTerm, setSelectedCategory, setSortBy } from '../store/filtersSlice'
import ProductCard from '../ui/ProductCard'

export default function ProductsPage() {
  const dispatch = useDispatch()
  const products = useSelector(selectVisibleProducts)
  const categories = useSelector(selectCategories)

  const [searchParams, setSearchParams] = useSearchParams()
  const [localSearch, setLocalSearch] = useState(searchParams.get('search') || '')

  // Initialize filters from URL on mount
  useEffect(() => {
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || 'all'
    const sort = searchParams.get('sort') || 'none'

    dispatch(setSearchTerm(search))
    dispatch(setSelectedCategory(category))
    dispatch(setSortBy(sort))
  }, [dispatch]) // run once

  // Fetch products and categories
  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchCategories())
  }, [dispatch])

  // Debounce search updates
  useEffect(() => {
    const handler = setTimeout(() => {
      dispatch(setSearchTerm(localSearch))
      if (localSearch) {
        searchParams.set('search', localSearch)
      } else {
        searchParams.delete('search')
      }
      setSearchParams(searchParams)
    }, 300)
    return () => clearTimeout(handler)
  }, [localSearch, dispatch, searchParams, setSearchParams])

  // Handlers for category and sort
  const handleCategoryChange = (value) => {
    dispatch(setSelectedCategory(value))
    if (value && value !== 'all') {
      searchParams.set('category', value)
    } else {
      searchParams.delete('category')
    }
    setSearchParams(searchParams)
  }

  const handleSortChange = (value) => {
    dispatch(setSortBy(value))
    if (value && value !== 'none') {
      searchParams.set('sort', value)
    } else {
      searchParams.delete('sort')
    }
    setSearchParams(searchParams)
  }

  return (
    <section aria-label="Product listing">
      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-end gap-4 mb-6">
        {/* Search */}
        <div className="flex-1">
          <label htmlFor="search" className="block text-sm font-medium">Search by title</label>
          <input
            id="search"
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search products..."
            className="mt-1 w-full rounded border px-3 py-2"
            aria-describedby="search-help"
          />
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium">Category</label>
          <select
            id="category"
            defaultValue={searchParams.get('category') || 'all'}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="mt-1 rounded border px-3 py-2"
          >
            <option value="all">All</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label htmlFor="sort" className="block text-sm font-medium">Sort by price</label>
          <select
            id="sort"
            defaultValue={searchParams.get('sort') || 'none'}
            onChange={(e) => handleSortChange(e.target.value)}
            className="mt-1 rounded border px-3 py-2"
          >
            <option value="none">None</option>
            <option value="price-asc">Low to High</option>
            <option value="price-desc">High to Low</option>
          </select>
        </div>
      </div>
      {/* Product grid */}
      <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => (
          <li key={p.id}><ProductCard product={p} /></li>
        ))}
      </ul>
    </section>
  )
}