'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import type { Master } from '@/types'

interface Props {
  masters: Master[]
}

export default function Team({ masters }: Props) {
  return (
    <section id="team" className="py-24 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            НАШИ <span className="text-accent">МАСТЕРА</span>
          </h2>
          <p className="text-text-muted">Только женщины-барберы — это наше УТП</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {masters.map((master, i) => (
            <motion.div
              key={master.id}
              className="bg-bg-card rounded-xl overflow-hidden border border-white/5 card-hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="relative h-64 bg-bg-primary">
                <Image
                  src={master.photo}
                  alt={master.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-2xl font-bold text-white">{master.name}</h3>
                <span className="text-accent text-sm font-medium">{master.role}</span>
                <p className="text-text-muted text-sm mt-3 leading-relaxed">{master.bio}</p>
                <blockquote className="mt-4 border-l-2 border-accent pl-4">
                  <p className="text-text-muted text-xs italic">"{master.quote}"</p>
                  <footer className="text-accent text-xs mt-1">— {master.quoteAuthor}</footer>
                </blockquote>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
