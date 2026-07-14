'use client'

import { useCartStore } from '@/lib/cart-store'
import { useEffect, useState } from 'react'

export function CartBadge() {
  const { getTotalItems } = useCartStore()
  const [count, setCount] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const unsubscribe = useCartStore.subscribe(
      (state) => state.items,
      () => setCount(getTotalItems())
    )

    setCount(getTotalItems())

    return () => unsubscribe()
  }, [getTotalItems])

  if (!mounted) {
    return null
  }

  if (count === 0) {
    return null
  }

  return (
    <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
      {count}
    </span>
  )
}
