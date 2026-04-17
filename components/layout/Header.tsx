'use client'

import { useState, useEffect } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import settings from '@/data/settings.json'

const navLinks = [
  { href: '#services', label: 'Услуги' },
  { href: '#team', label: 'Мастера' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#booking', label: 'Запись' },
  { href: '#contacts', label: 'Контакты' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg-primary/95 backdrop-blur-sm border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="font-heading text-xl font-bold text-white tracking-widest">
            BARBER<span className="text-accent"> SHOP 11</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-muted hover:text-accent transition-colors font-medium tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={settings.phoneLink}
            className="flex items-center gap-2 text-sm text-text-primary hover:text-accent transition-colors"
          >
            <Phone size={14} />
            {settings.phone}
          </a>
          <a
            href="#booking"
            className="bg-accent hover:bg-accent-bright text-white text-sm font-semibold px-4 py-2 rounded transition-colors"
          >
            Записаться
          </a>
        </div>

        <button
          className="md:hidden text-text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-bg-secondary border-t border-white/10">
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-text-primary hover:text-accent transition-colors font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              className="bg-accent text-white text-center font-semibold px-4 py-3 rounded transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Записаться
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
