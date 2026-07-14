'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'
import { useCartStore } from '@/lib/cart-store'
import { mockProducts } from '@/lib/mock-data'
import Link from 'next/link'

interface Product {
  id: number
  name: string
  description: string
  price: number
  quantity: number
}

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCartStore()

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const foundProduct = mockProducts.find((p) => p.id === parseInt(id))
      setProduct(foundProduct || null)
      setLoading(false)
    }, 300)
  }, [id])

  const handleAddToCart = () => {
    if (product && quantity > 0) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
      })
      alert('Added to cart!')
      router.push('/cart')
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <p className="text-slate-600">Loading...</p>
        </div>
      </>
    )
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <Link href="/shop">
              <Button className="mb-6 bg-slate-200 hover:bg-slate-300 text-slate-900">
                ← Back to Shop
              </Button>
            </Link>
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-red-600 mb-4">Product not found</p>
              <Link href="/shop">
                <Button className="bg-blue-600 hover:bg-blue-700">Return to Shop</Button>
              </Link>
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Link href="/shop">
            <Button className="mb-6 bg-slate-200 hover:bg-slate-300 text-slate-900">
              ← Back to Shop
            </Button>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg h-96 flex items-center justify-center">
              <div className="text-9xl">📦</div>
            </div>

            <div className="bg-white rounded-lg shadow p-8">
              <h1 className="text-4xl font-bold text-slate-900 mb-4">{product.name}</h1>

              <div className="mb-6">
                <p className="text-3xl font-bold text-blue-600 mb-2">
                  ${product.price.toFixed(2)}
                </p>
                <p className={`text-lg font-medium ${
                  product.quantity > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {product.quantity > 0 ? `In Stock (${product.quantity} available)` : 'Out of Stock'}
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-lg font-semibold text-slate-900 mb-3">Description</h2>
                <p className="text-slate-600 leading-relaxed">{product.description}</p>
              </div>

              {product.quantity > 0 && (
                <div className="mb-8">
                  <label className="block text-sm font-medium text-slate-700 mb-3">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded font-semibold"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      min="1"
                      max={product.quantity}
                      className="w-16 px-3 py-2 border border-slate-300 rounded text-center"
                    />
                    <button
                      onClick={() =>
                        setQuantity(Math.min(product.quantity, quantity + 1))
                      }
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded font-semibold"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              <Button
                onClick={handleAddToCart}
                disabled={product.quantity === 0}
                className={`w-full text-white font-bold py-3 rounded-lg text-lg ${
                  product.quantity > 0
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-slate-300 cursor-not-allowed'
                }`}
              >
                {product.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
              </Button>

              <Link href="/shop" className="block mt-4">
                <Button className="w-full bg-slate-200 hover:bg-slate-300 text-slate-900">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-4xl mb-3">🚚</div>
              <h3 className="font-semibold text-slate-900 mb-2">Free Shipping</h3>
              <p className="text-sm text-slate-600">On all orders over $50</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-4xl mb-3">🔒</div>
              <h3 className="font-semibold text-slate-900 mb-2">Secure Payment</h3>
              <p className="text-sm text-slate-600">Safe and encrypted transactions</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-4xl mb-3">↩️</div>
              <h3 className="font-semibold text-slate-900 mb-2">Easy Returns</h3>
              <p className="text-sm text-slate-600">30-day return policy</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
