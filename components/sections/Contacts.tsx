'use client'

import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, MessageCircle, Send } from 'lucide-react'
import settings from '@/data/settings.json'

export default function Contacts() {
  return (
    <section id="contacts" className="py-24 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.h2
          className="font-heading text-4xl md:text-5xl font-bold text-white text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-accent">КОНТАКТЫ</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-bg-card rounded-xl p-6 border border-white/5">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 rounded text-accent shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-text-muted text-xs uppercase tracking-wide mb-1">Адрес</div>
                    <div className="text-text-primary">{settings.address}</div>
                    <a href={settings.twogis} target="_blank" rel="noopener noreferrer" className="text-accent text-sm hover:underline mt-1 inline-block">
                      Открыть на 2GIS →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 rounded text-accent shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="text-text-muted text-xs uppercase tracking-wide mb-1">Режим работы</div>
                    <div className="text-text-primary">{settings.hours}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 rounded text-accent shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-text-muted text-xs uppercase tracking-wide mb-1">Телефон</div>
                    <a href={settings.phoneLink} className="text-text-primary hover:text-accent transition-colors text-lg font-medium">
                      {settings.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="text-text-muted text-xs uppercase tracking-wide mb-3">Мессенджеры</div>
                <div className="flex gap-3">
                  <a
                    href={settings.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] px-4 py-2 rounded text-sm transition-colors"
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </a>
                  <a
                    href={settings.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#229ED9]/10 hover:bg-[#229ED9]/20 text-[#229ED9] px-4 py-2 rounded text-sm transition-colors"
                  >
                    <Send size={16} />
                    Telegram
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="rounded-xl overflow-hidden h-80 lg:h-auto border border-white/10"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <iframe
              src="https://yandex.ru/map-widget/v1/?text=%D1%83%D0%BB.%20%D0%A1%D1%82%D1%80%D0%BE%D0%B8%D1%82%D0%B5%D0%BB%D0%B5%D0%B9%2C%202%2C%20%D0%A3%D1%81%D0%B8%D0%BD%D1%81%D0%BA&z=16"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen
              title="Карта Барбершоп 11"
              className="min-h-80"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
