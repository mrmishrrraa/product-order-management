'use client'

import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/auth-store'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { CartBadge } from './cart-badge'
import { useEffect, useState } from 'react'

export function Navbar() {
  const router = useRouter()
  const { user, logout } = useAuthStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const isCustomer = mounted && user?.role === 'CUSTOMER'

  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">P</span>
            </div>
            <span className="font-semibold text-slate-900 hidden sm:inline">ProductHub</span>
          </Link>

          <div className="flex items-center space-x-6">
            {isCustomer && (
              <Link href="/cart" className="relative">
                <Button className="bg-blue-100 hover:bg-blue-200 text-blue-700">
                  🛒 Cart
                </Button>
                <CartBadge />
              </Link>
            )}

            {user && (
              <>
                <div className="text-sm">
                  <p className="text-slate-700 font-medium">{user.name}</p>
                  <p className="text-slate-500 text-xs capitalize">{user.role.toLowerCase()}</p>
                </div>
                <Button
                  onClick={handleLogout}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-900"
                >
                  Logout
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
