'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })

    if (res.ok) {
      router.push('/admin')
    } else {
      setError('Неверный пароль')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-4">
      <div className="bg-bg-secondary rounded-2xl p-8 border border-white/10 w-full max-w-sm">
        <h1 className="font-heading text-2xl font-bold text-white text-center mb-8">
          BARBER SHOP 11<br />
          <span className="text-accent text-lg">Панель управления</span>
        </h1>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-text-muted text-xs mb-1 uppercase tracking-wide">Пароль</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Введите пароль"
              className="w-full bg-bg-primary border border-white/10 rounded px-4 py-3 text-text-primary focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-accent-bright disabled:opacity-50 text-white font-heading py-3 rounded transition-colors"
          >
            {loading ? 'Вход...' : 'ВОЙТИ'}
          </button>
        </form>
      </div>
    </div>
  )
}
