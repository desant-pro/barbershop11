'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { GalleryItem } from '@/types'

interface Props {
  items: GalleryItem[]
}

export default function Gallery({ items }: Props) {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const prev = () => setLightbox((i) => (i !== null ? (i - 1 + items.length) % items.length : null))
  const next = () => setLightbox((i) => (i !== null ? (i + 1) % items.length : null))

  return (
    <section id="gallery" className="py-24 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.h2
          className="font-heading text-4xl md:text-5xl font-bold text-white text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-accent">ГАЛЕРЕЯ</span>
        </motion.h2>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              className="break-inside-avoid cursor-pointer overflow-hidden rounded-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              onClick={() => setLightbox(i)}
            >
              <div className="relative aspect-square bg-bg-card hover:opacity-90 transition-opacity">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-4 right-4 text-white hover:text-accent" onClick={() => setLightbox(null)}>
              <X size={32} />
            </button>
            <button className="absolute left-4 text-white hover:text-accent" onClick={(e) => { e.stopPropagation(); prev() }}>
              <ChevronLeft size={40} />
            </button>
            <button className="absolute right-4 text-white hover:text-accent" onClick={(e) => { e.stopPropagation(); next() }}>
              <ChevronRight size={40} />
            </button>
            <div className="relative w-full max-w-3xl max-h-[80vh] mx-8" onClick={(e) => e.stopPropagation()}>
              <Image
                src={items[lightbox].src}
                alt={items[lightbox].alt}
                width={900}
                height={600}
                className="object-contain w-full h-full max-h-[80vh] rounded-lg"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
