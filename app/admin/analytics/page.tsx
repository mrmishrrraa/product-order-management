'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { mockProducts, mockOrders, mockUsers } from '@/lib/mock-data'

export default function AdminAnalyticsPage() {
  const totalProducts = mockProducts.length
  const totalOrders = mockOrders.length
  const totalUsers = mockUsers.length
  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Analytics</h1>
        <Link href="/dashboard">
          <Button className="bg-slate-200 hover:bg-slate-300 text-slate-900">← Back</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-slate-600 text-sm font-medium mb-2">Total Products</p>
          <p className="text-3xl font-bold text-blue-600">{totalProducts}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-slate-600 text-sm font-medium mb-2">Total Orders</p>
          <p className="text-3xl font-bold text-green-600">{totalOrders}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-slate-600 text-sm font-medium mb-2">Total Users</p>
          <p className="text-3xl font-bold text-purple-600">{totalUsers}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-slate-600 text-sm font-medium mb-2">Total Revenue</p>
          <p className="text-3xl font-bold text-orange-600">${totalRevenue.toFixed(2)}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Store Summary</h2>
        <div className="space-y-2 text-slate-600">
          <p>✓ {totalProducts} products in catalog</p>
          <p>✓ {totalOrders} orders placed</p>
          <p>✓ {totalUsers} registered users</p>
          <p>✓ ${totalRevenue.toFixed(2)} total revenue</p>
        </div>
      </div>
    </div>
  )
}
