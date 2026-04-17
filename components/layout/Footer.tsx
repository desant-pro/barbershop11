import { Phone, MapPin, Clock } from 'lucide-react'
import settings from '@/data/settings.json'

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <span className="font-heading text-2xl font-bold text-white tracking-widest">
              BARBER<span className="text-accent"> SHOP 11</span>
            </span>
            <p className="mt-3 text-text-muted text-sm">{settings.tagline}</p>
            <div className="flex items-center gap-3 mt-4">
              <a href={settings.vk} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent transition-colors text-sm">ВКонтакте</a>
              <span className="text-text-muted">·</span>
              <a href={settings.telegram} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent transition-colors text-sm">Telegram</a>
              <span className="text-text-muted">·</span>
              <a href={settings.twogis} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent transition-colors text-sm">2GIS</a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm text-white mb-3">Контакты</h4>
            <div className="flex flex-col gap-2">
              <a href={settings.phoneLink} className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors text-sm">
                <Phone size={14} />
                {settings.phone}
              </a>
              <div className="flex items-start gap-2 text-text-muted text-sm">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                {settings.address}
              </div>
              <div className="flex items-center gap-2 text-text-muted text-sm">
                <Clock size={14} />
                {settings.hours}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm text-white mb-3">Навигация</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                ['#services', 'Услуги'],
                ['#team', 'Мастера'],
                ['#gallery', 'Галерея'],
                ['#reviews', 'Отзывы'],
                ['#booking', 'Запись'],
                ['#contacts', 'Контакты'],
              ].map(([href, label]) => (
                <a key={href} href={href} className="text-text-muted hover:text-accent transition-colors text-sm">
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-text-muted text-xs">
          © {new Date().getFullYear()} BARBER SHOP 11, Усинск. Все права защищены.
        </div>
      </div>
    </footer>
  )
}
