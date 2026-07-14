'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/auth-store'
import { Navbar } from '@/components/navbar'
import Cookies from 'js-cookie'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const { user, checkAuth } = useAuthStore()

  useEffect(() => {
    checkAuth()
    setMounted(true)

    // Check if user is authenticated
    const token = Cookies.get('auth_token')
    if (!token) {
      router.push('/login')
    }
  }, [checkAuth, router])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-600">Loading...</div>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        {children}
      </main>
    </>
  )
}
