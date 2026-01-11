import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts, fetchCategories } from '../store/productsSlice'
import { selectVisibleProducts, selectCategories } from '../store/selectors'
import { setSearchTerm, setSelectedCategory, setSortBy } from '../store/filtersSlice'
import ProductCard from '../ui/ProductCard'

export default function ProductsPage() {
  const dispatch = useDispatch()
  const products = useSelector(selectVisibleProducts)
  const categories = useSelector(selectCategories)
  const [localSearch, setLocalSearch] = useState('')

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchCategories())
  }, [dispatch])

  // Debounce: update global searchTerm 300ms after user stops typing
  const debounced = useMemo(() => {
    const handler = setTimeout(() => dispatch(setSearchTerm(localSearch)), 300)
    return () => clearTimeout(handler)
  }, [localSearch, dispatch])
  useEffect(() => debounced, [debounced])

  return (
    <section aria-label="Product listing">
      <div className="flex flex-col md:flex-row md:items-end gap-4 mb-6">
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

        <div>
          <label htmlFor="category" className="block text-sm font-medium">Category</label>
          <select
            id="category"
            onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
            className="mt-1 rounded border px-3 py-2"
          >
            <option value="all">All</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="sort" className="block text-sm font-medium">Sort by price</label>
          <select
            id="sort"
            onChange={(e) => dispatch(setSortBy(e.target.value))}
            className="mt-1 rounded border px-3 py-2"
          >
            <option value="none">None</option>
            <option value="price-asc">Low to High</option>
            <option value="price-desc">High to Low</option>
          </select>
        </div>
      </div>

      <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => (
          <li key={p.id}><ProductCard product={p} /></li>
        ))}
      </ul>
    </section>
  )
}