'use client'

import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, CalendarDays, Scissors, Star, Users, Settings, LogOut } from 'lucide-react'

const nav = [
  { href: '/admin', label: 'Дашборд', icon: LayoutDashboard },
  { href: '/admin/bookings', label: 'Записи', icon: CalendarDays },
  { href: '/admin/services', label: 'Услуги', icon: Scissors },
  { href: '/admin/reviews', label: 'Отзывы', icon: Star },
  { href: '/admin/masters', label: 'Мастера', icon: Users },
  { href: '/admin/settings', label: 'Настройки', icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()

  if (pathname === '/admin/login') return <>{children}</>

  const logout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' })
    router.push('/admin/login')
  }

  return (
    <div className="min-h-screen bg-bg-primary flex">
      <aside className="w-56 bg-bg-secondary border-r border-white/10 flex flex-col fixed h-full">
        <div className="p-5 border-b border-white/10">
          <span className="font-heading text-lg font-bold text-white">
            BS<span className="text-accent">11</span>
          </span>
          <div className="text-text-muted text-xs mt-1">Панель управления</div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors ${
                pathname === href
                  ? 'bg-accent text-white'
                  : 'text-text-muted hover:text-text-primary hover:bg-white/5'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-6 py-4 text-text-muted hover:text-red-400 transition-colors text-sm border-t border-white/10"
        >
          <LogOut size={16} />
          Выйти
        </button>
      </aside>
      <main className="flex-1 ml-56 p-6">{children}</main>
    </div>
  )
}
