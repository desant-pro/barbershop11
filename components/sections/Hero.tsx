'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import settings from '@/data/settings.json'

const words = settings.heroTitle.split(' ')

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-primary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(74,157,62,0.08)_0%,_transparent_70%)]" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-6"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="font-heading text-5xl sm:text-7xl md:text-8xl font-bold text-white leading-none"
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
              }}
            >
              {word === 'ГОВОРИТ' ? (
                <span className="text-accent">{word}</span>
              ) : (
                word
              )}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {settings.heroSubtitle}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <a
            href="#booking"
            className="bg-accent hover:bg-accent-bright text-white font-heading text-lg px-8 py-4 rounded transition-all duration-200 hover:shadow-[0_0_20px_rgba(74,157,62,0.5)]"
          >
            ЗАПИСАТЬСЯ
          </a>
          <a
            href="#services"
            className="border border-white/20 hover:border-accent text-text-primary hover:text-accent font-heading text-lg px-8 py-4 rounded transition-all duration-200"
          >
            УСЛУГИ И ЦЕНЫ
          </a>
        </motion.div>

        <motion.div
          className="flex items-center justify-center gap-6 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <div className="text-center">
            <div className="font-heading text-3xl font-bold text-accent">{settings.rating}</div>
            <div className="text-text-muted text-xs mt-1">Рейтинг 2GIS</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-center">
            <div className="font-heading text-3xl font-bold text-white">3</div>
            <div className="text-text-muted text-xs mt-1">Мастера</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-center">
            <div className="font-heading text-3xl font-bold text-white">7+</div>
            <div className="text-text-muted text-xs mt-1">Лет работы</div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted hover:text-accent transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={32} />
      </motion.a>
    </section>
  )
}
