'use client'

import { useState, useEffect } from 'react'
import { mockOrders } from '@/lib/mock-data'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface Order {
  id: number
  userId: number
  total: number
  status: string
  date: string
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setOrders(mockOrders as any)
      setLoading(false)
    }, 300)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Orders</h1>
        <Link href="/dashboard">
          <Button className="bg-slate-200 hover:bg-slate-300 text-slate-900">← Back</Button>
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-slate-600">Loading orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-600">No orders found</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Order ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  Customer ID
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm text-slate-900 font-medium">#{order.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{order.userId}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    ${order.total.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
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
  )
}
