'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { mockProducts } from '@/lib/mock-data'
import Link from 'next/link'

interface Product {
  id: number
  name: string
  description: string
  price: number
  quantity: number
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setProducts([...mockProducts])
      setLoading(false)
    }, 300)
  }, [])

  const deleteProduct = (id: number) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return
    setProducts(products.filter((p) => p.id !== id))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Products</h1>
        <Link href="/admin/products/new">
          <Button className="bg-blue-600 hover:bg-blue-700">Add Product</Button>
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-slate-600">Loading products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-600 mb-4">No products found</p>
          <Link href="/admin/products/new">
            <Button className="bg-blue-600 hover:bg-blue-700">Add First Product</Button>
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Quantity</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm text-slate-900 font-medium">{product.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">${product.price.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{product.quantity}</td>
                  <td className="px-6 py-4 text-sm space-x-2 flex">
                    <Link href={`/admin/products/${product.id}/edit`}>
                      <Button className="bg-slate-600 hover:bg-slate-700 text-white text-xs py-1 px-3">
                        Edit
                      </Button>
                    </Link>
                    <Button
                      onClick={() => deleteProduct(product.id)}
                      className="bg-red-600 hover:bg-red-700 text-white text-xs py-1 px-3"
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
