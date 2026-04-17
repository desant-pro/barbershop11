import { NextResponse } from 'next/server'
import { readData, writeData } from '@/lib/data'
import type { Service } from '@/types'

export async function GET() {
  const data = readData<Service[]>('services.json')
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const data = await req.json()
  await writeData('services.json', data)
  return NextResponse.json({ success: true })
}
