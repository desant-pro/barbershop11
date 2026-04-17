'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Phone, CheckCircle } from 'lucide-react'
import settings from '@/data/settings.json'
import type { Service } from '@/types'

const schema = z.object({
  name: z.string().min(2, 'Введите ваше имя'),
  phone: z.string().min(10, 'Введите корректный номер телефона'),
  service: z.string().min(1, 'Выберите услугу'),
  master: z.string().min(1, 'Выберите мастера'),
  date: z.string().min(1, 'Выберите дату'),
  time: z.string().min(1, 'Выберите время'),
  comment: z.string().optional(),
})

type FormData = z.infer<typeof schema>

const timeSlots = Array.from({ length: 21 }, (_, i) => {
  const totalMin = 10 * 60 + i * 30
  const h = Math.floor(totalMin / 60).toString().padStart(2, '0')
  const m = (totalMin % 60).toString().padStart(2, '0')
  return `${h}:${m}`
})

interface Props {
  services: Service[]
}

export default function Booking({ services }: Props) {
  const [submitted, setSubmitted] = useState(false)
  const [whatsappText, setWhatsappText] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { master: 'Любой' },
  })

  const onSubmit = (data: FormData) => {
    const text = `Здравствуйте! Хочу записаться:\nУслуга: ${data.service}\nМастер: ${data.master}\nДата: ${data.date} в ${data.time}\nИмя: ${data.name}\nТелефон: ${data.phone}${data.comment ? `\nКомментарий: ${data.comment}` : ''}`
    setWhatsappText(encodeURIComponent(text))
    setSubmitted(true)
  }

  const inputClass = 'w-full bg-bg-primary border border-white/10 rounded px-4 py-3 text-text-primary text-sm focus:outline-none focus:border-accent transition-colors placeholder:text-text-muted'
  const labelClass = 'block text-text-muted text-xs mb-1 font-medium tracking-wide uppercase'
  const errorClass = 'text-red-400 text-xs mt-1'

  return (
    <section id="booking" className="py-24 bg-bg-primary">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            ЗАПИСЬ <span className="text-accent">ОНЛАЙН</span>
          </h2>
          <p className="text-text-muted">Заполните форму — заявка уйдёт прямо в WhatsApp</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              onSubmit={handleSubmit(onSubmit)}
              className="bg-bg-secondary rounded-2xl p-8 border border-white/5 space-y-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Ваше имя *</label>
                  <input {...register('name')} placeholder="Александр" className={inputClass} />
                  {errors.name && <p className={errorClass}>{errors.name.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Телефон *</label>
                  <input {...register('phone')} placeholder="+7 900 000-00-00" className={inputClass} />
                  {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label className={labelClass}>Услуга *</label>
                <select {...register('service')} className={inputClass}>
                  <option value="">Выберите услугу</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.name}>{s.name} — {s.price} ₽</option>
                  ))}
                </select>
                {errors.service && <p className={errorClass}>{errors.service.message}</p>}
              </div>

              <div>
                <label className={labelClass}>Мастер</label>
                <select {...register('master')} className={inputClass}>
                  <option value="Любой">Любой мастер</option>
                  <option value="Виктория">Виктория</option>
                  <option value="Екатерина">Екатерина</option>
                  <option value="Дарья">Дарья</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Дата *</label>
                  <input
                    {...register('date')}
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    className={inputClass}
                  />
                  {errors.date && <p className={errorClass}>{errors.date.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Время *</label>
                  <select {...register('time')} className={inputClass}>
                    <option value="">Выберите время</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.time && <p className={errorClass}>{errors.time.message}</p>}
                </div>
              </div>

              <div>
                <label className={labelClass}>Комментарий</label>
                <textarea
                  {...register('comment')}
                  placeholder="Пожелания, вопросы..."
                  rows={3}
                  className={inputClass + ' resize-none'}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent-bright text-white font-heading text-lg py-4 rounded transition-all hover:shadow-[0_0_20px_rgba(74,157,62,0.5)]"
              >
                ОТПРАВИТЬ ЗАЯВКУ
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              className="bg-bg-secondary rounded-2xl p-8 border border-accent/30 text-center space-y-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="flex justify-center">
                <CheckCircle size={60} className="text-accent" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">ЗАЯВКА ГОТОВА!</h3>
              <p className="text-text-muted text-sm">Выберите удобный способ связи — мы ответим в течение 15 минут</p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`https://wa.me/79121401515?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb855] text-white font-semibold py-4 rounded transition-colors"
                >
                  <MessageCircle size={20} />
                  Отправить в WhatsApp
                </a>
                <a
                  href={settings.phoneLink}
                  className="flex-1 flex items-center justify-center gap-2 border border-white/20 hover:border-accent text-text-primary hover:text-accent py-4 rounded transition-colors font-semibold"
                >
                  <Phone size={20} />
                  Позвонить сейчас
                </a>
              </div>

              <button
                onClick={() => setSubmitted(false)}
                className="text-text-muted text-sm hover:text-text-primary transition-colors underline"
              >
                Заполнить новую заявку
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
