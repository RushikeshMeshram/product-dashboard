import { useSelector } from 'react-redux'
// import { selectFavoritesIds, selectProducts } from '../store/selectors'
import { selectFavoritesIds, selectProducts }  from "../store/selectors.js"
import ProductCard from '../ui/ProductCard'

export default function FavoritesPage() {
  const favIds = useSelector(selectFavoritesIds)
  const products = useSelector(selectProducts)
  const favorites = products.filter(p => favIds.includes(p.id))

  return (
    <section aria-label="Favorites">
      <h2 className="text-lg font-semibold mb-4">Your Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favorites yet. Add some from the product list.</p>
      ) : (
        <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map(p => <li key={p.id}><ProductCard product={p} /></li>)}
        </ul>
      )}
    </section>
  )
}