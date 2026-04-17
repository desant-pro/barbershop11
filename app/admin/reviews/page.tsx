'use client'

import { useState, useEffect } from 'react'
import { Star } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import type { Review } from '@/types'

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([])

  useEffect(() => {
    fetch('/api/admin/reviews').then((r) => r.json()).then(setReviews)
  }, [])

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white mb-8">ОТЗЫВЫ</h1>
      <div className="space-y-3">
        {reviews.map((r) => (
          <div key={r.id} className="bg-bg-secondary rounded-xl p-5 border border-white/5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-accent" fill="currentColor" />
                  ))}
                </div>
                <p className="text-text-primary text-sm">"{r.text}"</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-text-muted text-xs font-medium">{r.author}</span>
                  <span className="text-text-muted text-xs">{formatDate(r.date)}</span>
                  <span className="text-text-muted text-xs bg-bg-primary px-2 py-0.5 rounded">{r.source}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
