'use client'

import { useState, useEffect } from 'react'

export default function SettingsPage() {
  const [form, setForm] = useState<Record<string, string | number>>({})
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/admin/settings').then((r) => r.json()).then(setForm)
  }, [])

  const save = async () => {
    await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const inputClass = 'w-full bg-bg-primary border border-white/10 rounded px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-accent transition-colors'
  const labelClass = 'block text-text-muted text-xs mb-1 uppercase tracking-wide'

  const fields = [
    { key: 'name', label: 'Название' },
    { key: 'tagline', label: 'Слоган' },
    { key: 'phone', label: 'Телефон' },
    { key: 'address', label: 'Адрес' },
    { key: 'hours', label: 'Режим работы' },
    { key: 'heroTitle', label: 'Заголовок Hero' },
    { key: 'heroSubtitle', label: 'Подзаголовок Hero' },
    { key: 'metaTitle', label: 'SEO Title' },
    { key: 'metaDescription', label: 'SEO Description' },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl font-bold text-white">НАСТРОЙКИ</h1>
        {saved && <span className="text-accent text-sm">✓ Сохранено</span>}
      </div>
      <div className="bg-bg-secondary rounded-xl p-6 border border-white/5 max-w-2xl">
        <div className="space-y-4">
          {fields.map(({ key, label }) => (
            <div key={key}>
              <label className={labelClass}>{label}</label>
              <input
                value={form[key] as string || ''}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className={inputClass}
              />
            </div>
          ))}
          <button onClick={save} className="bg-accent hover:bg-accent-bright text-white font-heading py-3 px-8 rounded transition-colors mt-2">
            СОХРАНИТЬ
          </button>
        </div>
        <p className="text-text-muted text-xs mt-4">
          ⚠️ Сохранение работает только локально (не на Vercel).
        </p>
      </div>
    </div>
  )
}
