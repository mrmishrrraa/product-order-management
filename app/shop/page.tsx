'use client'

import { useState, useEffect } from 'react'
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

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const { addItem } = useCartStore()

  useEffect(() => {
    // Simulate loading delay
    setTimeout(() => {
      setProducts(mockProducts)
      setLoading(false)
    }, 300)
  }, [])

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddToCart = (product: Product) => {
    if (product.quantity > 0) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      })
      alert('Added to cart!')
    }
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Shop Products</h1>
            <Link href="/cart">
              <Button className="bg-blue-600 hover:bg-blue-700">View Cart</Button>
            </Link>
          </div>

          <div className="mb-8">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-600">Loading products...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-600">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/shop/${product.id}`}>
                  <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden cursor-pointer h-full flex flex-col">
                    <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-48 flex items-center justify-center">
                      <div className="text-6xl">📦</div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">{product.name}</h3>
                      <p className="text-slate-600 text-sm mb-4 line-clamp-2 flex-grow">
                        {product.description}
                      </p>

                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <p className="text-2xl font-bold text-blue-600">
                            ${product.price.toFixed(2)}
                          </p>
                          <p className="text-sm text-slate-600">
                            {product.quantity > 0 ? (
                              <span className="text-green-600 font-medium">In Stock</span>
                            ) : (
                              <span className="text-red-600 font-medium">Out of Stock</span>
                            )}
                          </p>
                        </div>
                      </div>

                      <Button
                        onClick={(e) => {
                          e.preventDefault()
                          handleAddToCart(product)
                        }}
                        disabled={product.quantity === 0}
                        className={`w-full ${
                          product.quantity > 0
                            ? 'bg-blue-600 hover:bg-blue-700'
                            : 'bg-slate-300 cursor-not-allowed'
                        } text-white font-medium py-2 rounded`}
                      >
                        {product.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
                      </Button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
