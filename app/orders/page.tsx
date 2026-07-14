'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { mockOrders } from '@/lib/mock-data'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface Order {
  id: number
  items: Array<{ productId: number; quantity: number; price: number }>
  total: number
  status: string
  date: string
}

export default function UserOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setOrders(mockOrders)
      setLoading(false)
    }, 300)
  }, [])

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900">My Orders</h1>
            <Link href="/shop">
              <Button className="bg-blue-600 hover:bg-blue-700">Shop Now</Button>
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-600">Loading orders...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-slate-600 mb-4">You haven&apos;t placed any orders yet</p>
              <Link href="/shop">
                <Button className="bg-blue-600 hover:bg-blue-700">Start Shopping</Button>
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Order ID
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-slate-200 hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-900 font-medium">#{order.id}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {order.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
