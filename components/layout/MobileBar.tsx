'use client'

import { Phone, MessageCircle, CalendarDays } from 'lucide-react'
import settings from '@/data/settings.json'

export default function MobileBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-bg-secondary border-t border-white/10 flex">
      <a
        href={settings.phoneLink}
        className="flex-1 flex flex-col items-center gap-1 py-3 text-text-muted hover:text-accent transition-colors"
      >
        <Phone size={20} />
        <span className="text-xs">Позвонить</span>
      </a>
      <a
        href={settings.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center gap-1 py-3 text-text-muted hover:text-accent transition-colors"
      >
        <MessageCircle size={20} />
        <span className="text-xs">WhatsApp</span>
      </a>
      <a
        href="#booking"
        className="flex-1 flex flex-col items-center gap-1 py-3 bg-accent text-white"
      >
        <CalendarDays size={20} />
        <span className="text-xs font-semibold">Записаться</span>
      </a>
    </div>
  )
}
