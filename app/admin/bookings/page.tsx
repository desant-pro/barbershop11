'use client'

import { useState, useEffect } from 'react'
import { Phone, MessageCircle } from 'lucide-react'
import type { Booking } from '@/types'

const statusLabels: Record<string, string> = {
  new: 'Новая',
  confirmed: 'Подтверждена',
  completed: 'Выполнена',
  cancelled: 'Отменена',
}

const statusColors: Record<string, string> = {
  new: 'bg-accent/20 text-accent',
  confirmed: 'bg-blue-500/20 text-blue-400',
  completed: 'bg-green-500/20 text-green-400',
  cancelled: 'bg-red-500/20 text-red-400',
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])

  useEffect(() => {
    fetch('/api/bookings').then((r) => r.json()).then(setBookings)
  }, [])

  const updateStatus = async (id: string, status: string) => {
    const updated = bookings.map((b) => b.id === id ? { ...b, status: status as Booking['status'] } : b)
    setBookings(updated)
    await fetch('/api/admin/services', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) })
  }

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-white mb-8">ЗАПИСИ</h1>
      {bookings.length === 0 ? (
        <div className="bg-bg-secondary rounded-xl p-12 text-center text-text-muted border border-white/5">
          Записей пока нет. Они появятся когда клиенты заполнят форму.
        </div>
      ) : (
        <div className="bg-bg-secondary rounded-xl border border-white/5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-white/10">
              <tr className="text-text-muted text-xs uppercase tracking-wide">
                {['Дата/Время', 'Клиент', 'Телефон', 'Услуга', 'Мастер', 'Статус', 'Действия'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {bookings.slice().reverse().map((b) => (
                <tr key={b.id} className="hover:bg-white/3 transition-colors">
                  <td className="px-4 py-3 text-text-muted">{b.date}<br />{b.time}</td>
                  <td className="px-4 py-3 text-text-primary font-medium">{b.name}</td>
                  <td className="px-4 py-3 text-text-muted">{b.phone}</td>
                  <td className="px-4 py-3 text-text-muted max-w-xs truncate">{b.service}</td>
                  <td className="px-4 py-3 text-text-muted">{b.master}</td>
                  <td className="px-4 py-3">
                    <select
                      value={b.status}
                      onChange={(e) => updateStatus(b.id, e.target.value)}
                      className={`text-xs px-2 py-1 rounded border-0 bg-transparent cursor-pointer ${statusColors[b.status]}`}
                    >
                      {Object.entries(statusLabels).map(([v, l]) => (
                        <option key={v} value={v} className="bg-bg-secondary text-text-primary">{l}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <a href={`tel:${b.phone}`} className="p-1.5 bg-white/5 hover:bg-accent/20 rounded transition-colors" title="Позвонить">
                        <Phone size={14} />
                      </a>
                      <a
                        href={`https://wa.me/${b.phone.replace(/\D/g, '')}?text=Здравствуйте, ${b.name}! Подтверждаем вашу запись на ${b.date} в ${b.time}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 bg-white/5 hover:bg-[#25D366]/20 rounded transition-colors"
                        title="WhatsApp"
                      >
                        <MessageCircle size={14} />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
