import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { fetchProductById } from '../store/productsSlice.js'
import { selectProductById, selectFavoritesIds } from '../store/selectors.js'
import { toggleFavorite } from '../store/favoritesSlice.js'

export default function ProductDetailPage() {
  const { id } = useParams()
  const productId = Number(id)
  const dispatch = useDispatch()
  const product = useSelector(selectProductById(productId))
  const favIds = useSelector(selectFavoritesIds)
  const isFav = favIds.includes(productId)

  useEffect(() => {
    if (!product) dispatch(fetchProductById(productId))
  }, [dispatch, product, productId])

  if (!product) return <p>Loading product...</p>

  return (
    <article className="bg-white rounded border p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <img src={product.image} alt={product.title} className="w-full h-80 object-contain bg-gray-100" />
        <div>
          <h1 className="text-xl font-semibold">{product.title}</h1>
          <p className="mt-2 text-gray-600">{product.category}</p>
          <p className="mt-4 text-2xl font-bold">₹ {product.price}</p>
          <p className="mt-4 leading-relaxed">{product.description}</p>
          <button
            onClick={() => dispatch(toggleFavorite(productId))}
            aria-pressed={isFav}
            className={`mt-6 rounded px-4 py-2 border ${isFav ? 'bg-yellow-100 border-yellow-400' : 'bg-white'}`}
          >
            {isFav ? '★ Remove from favorites' : '☆ Add to favorites'}
          </button>
        </div>
      </div>
    </article>
  )
}