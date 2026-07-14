'use client'

import { useEffect, useState } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const { user } = useAuthStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const isAdmin = user?.role === 'ADMIN'

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          Welcome, {user?.name}!
        </h1>
        <p className="text-slate-600">
          {isAdmin ? 'Manage products and monitor your store' : 'Browse and purchase products'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isAdmin ? (
          <>
            <Link href="/admin/products">
              <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer">
                <div className="text-4xl mb-3">📦</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Products</h3>
                <p className="text-slate-600 mb-4">Manage your product catalog</p>
                <Button className="bg-blue-600 hover:bg-blue-700">View Products</Button>
              </div>
            </Link>

            <Link href="/admin/orders">
              <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer">
                <div className="text-4xl mb-3">📋</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Orders</h3>
                <p className="text-slate-600 mb-4">View all customer orders</p>
                <Button className="bg-blue-600 hover:bg-blue-700">View Orders</Button>
              </div>
            </Link>

            <Link href="/admin/users">
              <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer">
                <div className="text-4xl mb-3">👥</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Users</h3>
                <p className="text-slate-600 mb-4">Manage user accounts</p>
                <Button className="bg-blue-600 hover:bg-blue-700">View Users</Button>
              </div>
            </Link>

            <Link href="/admin/analytics">
              <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer">
                <div className="text-4xl mb-3">📊</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Analytics</h3>
                <p className="text-slate-600 mb-4">View store analytics</p>
                <Button className="bg-blue-600 hover:bg-blue-700">View Analytics</Button>
              </div>
            </Link>
          </>
        ) : (
          <>
            <Link href="/shop">
              <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer">
                <div className="text-4xl mb-3">🛍️</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Shop</h3>
                <p className="text-slate-600 mb-4">Browse all products</p>
                <Button className="bg-blue-600 hover:bg-blue-700">Start Shopping</Button>
              </div>
            </Link>

            <Link href="/orders">
              <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer">
                <div className="text-4xl mb-3">🧾</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">My Orders</h3>
                <p className="text-slate-600 mb-4">View your purchase history</p>
                <Button className="bg-blue-600 hover:bg-blue-700">View Orders</Button>
              </div>
            </Link>

            <Link href="/cart">
              <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer">
                <div className="text-4xl mb-3">🛒</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Shopping Cart</h3>
                <p className="text-slate-600 mb-4">View your cart items</p>
                <Button className="bg-blue-600 hover:bg-blue-700">View Cart</Button>
              </div>
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
