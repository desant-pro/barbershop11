'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import type { Master } from '@/types'

export default function MastersPage() {
  const [masters, setMasters] = useState<Master[]>([])
  const [editing, setEditing] = useState<string | null>(null)
  const [form, setForm] = useState<Partial<Master>>({})
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/admin/masters').then((r) => r.json()).then(setMasters)
  }, [])

  const startEdit = (master: Master) => {
    setEditing(master.id)
    setForm({ name: master.name, bio: master.bio, photoFallback: master.photoFallback })
  }

  const save = async () => {
    const updated = masters.map((m) => m.id === editing ? { ...m, ...form } : m)
    setMasters(updated)
    setEditing(null)
    await fetch('/api/admin/masters', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const inputClass = 'w-full bg-bg-primary border border-white/10 rounded px-3 py-2 text-text-primary text-sm focus:outline-none focus:border-accent transition-colors'

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl font-bold text-white">МАСТЕРА</h1>
        {saved && <span className="text-accent text-sm">✓ Сохранено</span>}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {masters.map((master) => (
          <div key={master.id} className="bg-bg-secondary rounded-xl border border-white/5 overflow-hidden">
            <div className="relative h-48 bg-bg-primary">
              <Image src={master.photo} alt={master.name} fill className="object-cover object-top" />
            </div>
            <div className="p-5">
              {editing === master.id ? (
                <div className="space-y-3">
                  <div>
                    <label className="text-text-muted text-xs mb-1 block">Имя</label>
                    <input value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="text-text-muted text-xs mb-1 block">Биография</label>
                    <textarea value={form.bio || ''} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} className={inputClass + ' resize-none'} />
                  </div>
                  <div>
                    <label className="text-text-muted text-xs mb-1 block">URL фото</label>
                    <input value={form.photoFallback || ''} onChange={(e) => setForm({ ...form, photoFallback: e.target.value })} className={inputClass} />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={save} className="flex-1 bg-accent text-white text-sm py-2 rounded hover:bg-accent-bright transition-colors">Сохранить</button>
                    <button onClick={() => setEditing(null)} className="flex-1 border border-white/10 text-text-muted text-sm py-2 rounded hover:text-text-primary transition-colors">Отмена</button>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="font-heading text-xl font-bold text-white">{master.name}</h3>
                  <span className="text-accent text-sm">{master.role}</span>
                  <p className="text-text-muted text-xs mt-2 leading-relaxed">{master.bio}</p>
                  <button onClick={() => startEdit(master)} className="mt-4 text-accent text-xs hover:underline">
                    Редактировать →
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
