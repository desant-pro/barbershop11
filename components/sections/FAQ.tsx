'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  { q: 'Нужно ли записываться заранее?', a: 'Рекомендуем записываться заранее, особенно в выходные. Принимаем и без записи при наличии свободного мастера.' },
  { q: 'Как долго длится стрижка?', a: 'Простая стрижка — 30–40 минут. Стрижка с Fade — 45–60 минут. Комплекс стрижка + борода — около 90 минут.' },
  { q: 'Работаете ли вы без выходных?', a: 'Да! Работаем ежедневно с 10:00 до 20:00, включая праздники.' },
  { q: 'Какие способы оплаты?', a: 'Принимаем карту, наличные, электронные кошельки и переводы с карты на карту.' },
  { q: 'Есть ли детские стрижки?', a: 'Да, делаем стрижки детям от 3 лет. Дошкольная стрижка — 1 100 ₽, подростковая (6–14 лет) — 1 300 ₽.' },
  { q: 'Можно ли приехать на выезд?', a: 'Да, выезд на дом доступен. Уточняйте условия по телефону или WhatsApp.' },
  { q: 'Как записаться через WhatsApp?', a: 'Нажмите кнопку "Записаться" или "WhatsApp" на сайте — откроется чат с уже заполненным сообщением о вашей заявке.' },
  { q: 'Мастера — только женщины. Это нормально?', a: 'Абсолютно! Наши барберы Виктория, Екатерина и Дарья — профессионалы с большим опытом. Рейтинг 4.9 на 2GIS говорит сам за себя.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24 bg-bg-primary">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.h2
          className="font-heading text-4xl md:text-5xl font-bold text-white text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          ЧАСТО <span className="text-accent">СПРАШИВАЮТ</span>
        </motion.h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="bg-bg-card rounded-lg border border-white/5 overflow-hidden"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/3 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-text-primary font-medium pr-4">{faq.q}</span>
                {open === i ? (
                  <Minus size={18} className="text-accent shrink-0" />
                ) : (
                  <Plus size={18} className="text-text-muted shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-text-muted text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
