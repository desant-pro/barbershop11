'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Scissors, Sparkles, Star, Zap, Droplet, Heart, Eye, Wind, Palette } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import type { Service } from '@/types'

const iconMap: Record<string, React.ElementType> = {
  Scissors, Sparkles, Star, Zap, Droplet, Heart, Eye, Wind, Palette,
}

const categories = [
  { id: 'all', label: 'Все услуги' },
  { id: 'haircut', label: 'Стрижки' },
  { id: 'shaving', label: 'Бритьё' },
  { id: 'combo', label: 'Комплекс' },
  { id: 'face_care', label: 'Уход за кожей' },
  { id: 'coloring', label: 'Тонирование' },
  { id: 'hair_removal', label: 'Удаление' },
  { id: 'extra', label: 'Доп. услуги' },
]

interface Props {
  services: Service[]
}

export default function Services({ services }: Props) {
  const [active, setActive] = useState('all')

  const filtered = active === 'all' ? services : services.filter((s) => s.category === active)

  return (
    <section id="services" className="py-24 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            УСЛУГИ И <span className="text-accent">ЦЕНЫ</span>
          </h2>
          <p className="text-text-muted">Актуальный прайс — без скрытых доплат</p>
        </motion.div>

        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-4 py-2 rounded text-sm font-medium transition-all ${
                active === cat.id
                  ? 'bg-accent text-white'
                  : 'bg-bg-card text-text-muted hover:text-text-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((service, i) => {
            const Icon = iconMap[service.icon] || Scissors
            return (
              <motion.div
                key={service.id}
                className="bg-bg-card rounded-lg p-5 card-hover border border-white/5 relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                {service.isPopular && (
                  <span className="absolute top-3 right-3 bg-accent text-white text-xs px-2 py-0.5 rounded font-medium">
                    Хит
                  </span>
                )}
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-accent/10 rounded text-accent shrink-0">
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-text-primary font-medium text-sm leading-snug">{service.name}</h3>
                    <p className="text-text-muted text-xs mt-1">{service.duration}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-heading text-xl font-bold text-accent">
                    {formatPrice(service.price)}
                  </span>
                  <a
                    href="#booking"
                    className="text-xs text-text-muted hover:text-accent transition-colors border border-white/10 hover:border-accent/40 px-3 py-1.5 rounded"
                  >
                    Записаться
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
