'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'
import { useCartStore } from '@/lib/cart-store'
import Link from 'next/link'

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, getTotalPrice } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleCheckout = () => {
    if (items.length === 0) return

    setLoading(true)

    // Simulate checkout delay
    setTimeout(() => {
      clearCart()
      alert('Order placed successfully!')
      setLoading(false)
      // In a real app, redirect to order confirmation page
    }, 500)
  }

  if (!mounted) {
    return null
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Link href="/shop">
            <Button className="mb-6 bg-slate-200 hover:bg-slate-300 text-slate-900">
              ← Continue Shopping
            </Button>
          </Link>

          <h1 className="text-3xl font-bold text-slate-900 mb-8">Shopping Cart</h1>

          {items.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-slate-600 mb-4">Your cart is empty</p>
              <Link href="/shop">
                <Button className="bg-blue-600 hover:bg-blue-700">Continue Shopping</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-lg shadow overflow-hidden">
                  <table className="min-w-full">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                          Product
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                          Price
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                          Quantity
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                          Total
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item) => (
                        <tr key={item.id} className="border-b border-slate-200 hover:bg-slate-50">
                          <td className="px-6 py-4 text-sm text-slate-900 font-medium">
                            {item.name}
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">
                            ${item.price.toFixed(2)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, Math.max(1, item.quantity - 1))
                                }
                                className="px-2 py-1 bg-slate-200 hover:bg-slate-300 rounded text-sm"
                              >
                                −
                              </button>
                              <span className="w-8 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="px-2 py-1 bg-slate-200 hover:bg-slate-300 rounded text-sm"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-red-600 hover:text-red-700 font-medium text-sm"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow p-6 sticky top-6">
                  <h2 className="text-xl font-bold text-slate-900 mb-4">Order Summary</h2>

                  <div className="space-y-3 mb-6 pb-6 border-b border-slate-200">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal</span>
                      <span>${getTotalPrice().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Shipping</span>
                      <span>Free</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Tax</span>
                      <span>$0.00</span>
                    </div>
                  </div>

                  <div className="flex justify-between text-xl font-bold text-slate-900 mb-6">
                    <span>Total</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>

                  <Button
                    onClick={handleCheckout}
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2"
                  >
                    {loading ? 'Processing...' : 'Proceed to Checkout'}
                  </Button>

                  <Button
                    onClick={() => clearCart()}
                    className="w-full mt-2 bg-slate-200 hover:bg-slate-300 text-slate-900"
                  >
                    Clear Cart
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
