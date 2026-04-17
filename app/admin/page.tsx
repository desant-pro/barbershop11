import Link from 'next/link'
import { CalendarDays, Clock, CheckCircle, XCircle } from 'lucide-react'
import { readData } from '@/lib/data'
import type { Booking } from '@/types'

export default function AdminDashboard() {
  let bookings: Booking[] = []
  try { bookings = readData<Booking[]>('bookings.json') } catch { bookings = [] }

  const today = new Date().toISOString().split('T')[0]
  const todayCount = bookings.filter((b) => b.date === today).length
  const newCount = bookings.filter((b) => b.status === 'new').length
  const recent = bookings.slice(-5).reverse()

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white mb-8">ДАШБОРД</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Всего записей', value: bookings.length, icon: CalendarDays },
          { label: 'Сегодня', value: todayCount, icon: Clock },
          { label: 'Новые заявки', value: newCount, icon: CheckCircle },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-bg-secondary rounded-xl p-6 border border-white/5">
            <div className="flex items-center gap-3 mb-2">
              <Icon size={20} className="text-accent" />
              <span className="text-text-muted text-sm">{label}</span>
            </div>
            <div className="font-heading text-4xl font-bold text-white">{value}</div>
          </div>
        ))}
      </div>

      <div className="bg-bg-secondary rounded-xl border border-white/5 overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <h2 className="font-heading text-lg text-white">Последние заявки</h2>
          <Link href="/admin/bookings" className="text-accent text-sm hover:underline">Все записи →</Link>
        </div>
        {recent.length === 0 ? (
          <div className="p-6 text-center text-text-muted">Записей пока нет</div>
        ) : (
          <div className="divide-y divide-white/5">
            {recent.map((b) => (
              <div key={b.id} className="px-4 py-3 flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="text-text-primary text-sm font-medium">{b.name}</div>
                  <div className="text-text-muted text-xs">{b.service}</div>
                </div>
                <div className="text-text-muted text-xs">{b.date} {b.time}</div>
                <span className={`text-xs px-2 py-1 rounded ${
                  b.status === 'new' ? 'bg-accent/20 text-accent' :
                  b.status === 'confirmed' ? 'bg-blue-500/20 text-blue-400' :
                  b.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {b.status === 'new' ? 'Новая' : b.status === 'confirmed' ? 'Подтверждена' : b.status === 'completed' ? 'Выполнена' : 'Отменена'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
