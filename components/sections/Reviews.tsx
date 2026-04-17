'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import type { Review } from '@/types'

interface Props {
  reviews: Review[]
}

export default function Reviews({ reviews }: Props) {
  const [index, setIndex] = useState(0)

  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length)
  const next = () => setIndex((i) => (i + 1) % reviews.length)

  const visible = [
    reviews[index],
    reviews[(index + 1) % reviews.length],
    reviews[(index + 2) % reviews.length],
  ]

  return (
    <section id="reviews" className="py-24 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-accent">ОТЗЫВЫ</span> КЛИЕНТОВ
          </h2>
          <div className="flex items-center justify-center gap-2 text-accent">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} fill="currentColor" />
            ))}
            <span className="text-white font-heading text-xl ml-2">4.9</span>
            <span className="text-text-muted text-sm">/ 20 оценок на 2GIS</span>
          </div>
        </motion.div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visible.map((review, i) => (
              <motion.div
                key={`${review.id}-${index}`}
                className="bg-bg-card rounded-xl p-6 border border-white/5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-accent" fill="currentColor" />
                  ))}
                </div>
                <p className="text-text-primary text-sm leading-relaxed mb-4">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-text-primary text-sm font-medium">{review.author}</div>
                    <div className="text-text-muted text-xs">{formatDate(review.date)}</div>
                  </div>
                  <span className="text-text-muted text-xs bg-bg-primary px-2 py-1 rounded">2GIS</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-white/20 hover:border-accent hover:text-accent transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === index ? 'bg-accent w-4' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-2 rounded-full border border-white/20 hover:border-accent hover:text-accent transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
