import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite } from '../store/favoritesSlice.js'
import { selectFavoritesIds } from '../store/selectors.js'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const favoriteIds = useSelector(selectFavoritesIds)
  const isFav = favoriteIds.includes(product.id)

  return (
    <article className="bg-white border rounded-lg overflow-hidden h-full flex flex-col" aria-label={product.title}>
      <img
        src={product.image}
        alt={product.title}
        className="h-48 w-full object-contain bg-gray-100"
        loading="lazy"
      />
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-sm font-semibold line-clamp-2">{product.title}</h3>
        <p className="mt-2 text-gray-700 font-medium">₹ {product.price}</p>
        <div className="mt-auto flex items-center justify-between">
          <Link to={`/product/${product.id}`} className="text-blue-600 hover:underline">Details</Link>
          <button
            aria-pressed={isFav}
            aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
            onClick={() => dispatch(toggleFavorite(product.id))}
            className={`rounded px-3 py-1 border ${isFav ? 'bg-yellow-100 border-yellow-400' : 'bg-white'}`}
          >
            {isFav ? '★ Favorited' : '☆ Favorite'}
          </button>
        </div>
      </div>
    </article>
  )
}