'use client'

import { useState, useEffect } from 'react'
import { formatPrice } from '@/lib/utils'
import type { Service } from '@/types'

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [editing, setEditing] = useState<string | null>(null)
  const [editPrice, setEditPrice] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/admin/services').then((r) => r.json()).then(setServices)
  }, [])

  const savePrice = async (id: string) => {
    const updated = services.map((s) => s.id === id ? { ...s, price: parseInt(editPrice) } : s)
    setServices(updated)
    setEditing(null)
    await fetch('/api/admin/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl font-bold text-white">УСЛУГИ</h1>
        {saved && <span className="text-accent text-sm">✓ Сохранено</span>}
      </div>
      <div className="bg-bg-secondary rounded-xl border border-white/5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-white/10">
            <tr className="text-text-muted text-xs uppercase tracking-wide">
              {['Название', 'Категория', 'Длительность', 'Цена', ''].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {services.map((s) => (
              <tr key={s.id} className="hover:bg-white/3 transition-colors">
                <td className="px-4 py-3 text-text-primary max-w-xs">
                  {s.name}
                  {s.isPopular && <span className="ml-2 text-xs bg-accent/20 text-accent px-1.5 py-0.5 rounded">Хит</span>}
                </td>
                <td className="px-4 py-3 text-text-muted">{s.category}</td>
                <td className="px-4 py-3 text-text-muted">{s.duration}</td>
                <td className="px-4 py-3">
                  {editing === s.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                        className="w-24 bg-bg-primary border border-accent rounded px-2 py-1 text-text-primary text-sm focus:outline-none"
                        autoFocus
                      />
                      <button onClick={() => savePrice(s.id)} className="text-accent text-xs hover:underline">Сохранить</button>
                      <button onClick={() => setEditing(null)} className="text-text-muted text-xs hover:underline">Отмена</button>
                    </div>
                  ) : (
                    <span className="font-heading text-accent font-bold">{formatPrice(s.price)}</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {editing !== s.id && (
                    <button
                      onClick={() => { setEditing(s.id); setEditPrice(s.price.toString()) }}
                      className="text-text-muted hover:text-accent text-xs transition-colors"
                    >
                      Изменить цену
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-text-muted text-xs mt-4">
        ⚠️ Сохранение в JSON-файлы работает только локально. На Vercel — read-only.
      </p>
    </div>
  )
}
