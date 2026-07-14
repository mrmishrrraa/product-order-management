'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie'

export default function Page() {
  const router = useRouter()

  useEffect(() => {
    const token = Cookies.get('auth_token')
    if (token) {
      router.push('/dashboard')
    } else {
      router.push('/login')
    }
  }, [router])

  return (
    <main className="relative flex min-h-screen items-center justify-center">
      <div className="text-slate-600">Redirecting...</div>
    </main>
  )
}
