'use client'

import { motion } from 'framer-motion'
import { Star, Users, Clock, Home, Wifi, CreditCard } from 'lucide-react'

const features = [
  { icon: Star, title: 'Рейтинг 4.9', desc: '20 оценок на 2GIS — лучший барбершоп Усинска' },
  { icon: Users, title: '3 мастера', desc: 'Виктория, Екатерина и Дарья — только женщины-барберы' },
  { icon: Clock, title: 'Без выходных', desc: 'Работаем каждый день с 10:00 до 20:00' },
  { icon: Home, title: 'Выезд на дом', desc: 'Индивидуальный сервис у вас дома' },
  { icon: Wifi, title: 'Бесплатный Wi-Fi', desc: 'Подключайтесь во время стрижки' },
  { icon: CreditCard, title: 'Любая оплата', desc: 'Карта, наличные, электронный кошелёк, перевод' },
]

export default function Features() {
  return (
    <section className="py-24 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.h2
          className="font-heading text-4xl md:text-5xl font-bold text-white text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          ПОЧЕМУ <span className="text-accent">BARBER SHOP 11</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              className="bg-bg-card rounded-lg p-6 border border-white/5 card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="p-3 bg-accent/10 rounded-lg w-fit mb-4">
                <f.icon size={24} className="text-accent" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-text-muted text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
